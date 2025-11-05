'use server';

import { auth, db } from "@/firebase/admin";
import { cookies } from "next/headers";

// Define the expected return type for clarity and type-safety on the client-side
interface AuthResult {
  success: boolean;
  message: string;
}

// Assuming these interfaces are defined elsewhere in your project
// interface SignUpParams { uid: string; name: string; email: string; }
// interface SignInParams { email: string; idToken: string; }

// --- SET SESSION (Internal Utility) ---
export async function setSession(idToken: string): Promise<void> {
  const cookieStore = await cookies(); // Await is not necessary for cookies() since Next 13.4
  
  // Create a 7-day expiration time in milliseconds
  const sevenDaysInMs = 60 * 60 * 24 * 7 * 1000;
  
  // FIX: Correct syntax for createSessionCookie arguments
  const sessionCookie = await auth.createSessionCookie(idToken, {
    expiresIn: sevenDaysInMs,
  });

  cookieStore.set('session', sessionCookie, {
    maxAge: sevenDaysInMs,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    sameSite: "lax",
  });
}

// --- SIGN UP (User Profile Creation in Firestore) ---
export async function signUp(params: SignUpParams): Promise<AuthResult> {
  const { uid, name, email } = params;

  try {
    // 1. Check if the Firestore profile exists (Optional, but useful for idempotency)
    const userRecord = await db.collection('users').doc(uid).get();
    if (userRecord.exists) {
      return {
        success: false,
        message: 'User profile already exists. Please sign in instead.'
      };
    }

    // 2. Create the user profile document in Firestore
    await db.collection('users').doc(uid).set({
      name,
      email
    });

    return {
      success: true,
      message: 'Account created successfully. Please sign-in.'
    };
  } catch (e: unknown) {
    // FIX: Using 'unknown' for robust error handling
    
    console.error('Error creating user profile in Firestore:', e);
    
    let errorMessage = 'Failed to create an account.';

    // Check for specific Firebase Admin Auth errors (if any were involved)
    if (typeof e === 'object' && e !== null && 'code' in e) {
        // e.code will generally come from Firebase Admin SDK errors.
        if ((e as { code: string }).code === "auth/email-already-exists") {
             errorMessage = 'This email is already in use.';
        }
        // Handle Firestore permission denied errors here if necessary
    }

    return {
      success: false,
      message: errorMessage
    };
  }
}


// --- SIGN IN (Session Creation) ---
export async function signIn(params: SignInParams): Promise<AuthResult> {
  const { email, idToken } = params;

  try {
    // 1. Verify user existence in Firebase Auth
    const userRecord = await auth.getUserByEmail(email);
    if (!userRecord) {
      return {
        success: false,
        message: "User does not exist. Create an account.",
      };
    }

    // 2. Create and set the session cookie
    await setSession(idToken);
    
    return {
        success: true,
        message: "Sign in successful."
    };
  } catch (error: unknown) {
    // FIX: Using 'unknown' for robust error handling
    console.error("Error during sign-in or session creation:", error);

    return {
      success: false,
      message: "Failed to log into account. Please try again.",
    };
  }
}


export async function getCurrentUser(): Promise<User | null> {
    // 1. Get cookie store (await is usually not needed)
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session')?.value;
    
    if (!sessionCookie) {
        return null;
    }

    try {
        // Verify session cookie with Firebase Admin SDK
        const decodedClaims = await auth.verifySessionCookie(sessionCookie, true);
        
        // Fetch user data from Firestore
        const userRecord = await db
            .collection("users")
            .doc(decodedClaims.uid)
            .get();
        
        if (!userRecord.exists) {
            return null;
        }

        // Return user data combined with the Firestore document ID (which is the UID)
        return {
            ...userRecord.data(),
            id: userRecord.id // userRecord.id is the UID
        } as User;

    } catch (e: unknown) { // Use unknown for better type safety
        console.error("Session verification failed or Firestore lookup error:", e);
        
        // 🚨 IMPORTANT FIX: Must return null on error to satisfy the function contract
        return null; 
    }
}

export async function isAuthenticated() {
  const user = await getCurrentUser();
  return !!user;
}
export async function signOut() {
  const cookieStore = await cookies();

  cookieStore.delete("session");
}
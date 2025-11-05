import { db } from "@/firebase/admin";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { getRandomInterviewCover } from "@/lib/utils";

export async function GET(){
    return Response.json({success:true,data:'Thank You!'},{status:200});
}

export async function POST(request: Request) {
    const { type, role, level, techstack, amount, userid } = await request.json();

    try {
        const { text:questions } = await generateText({
            model: google("gemini-2.0-flash-001"),
            prompt: `Prepare questions for a job interview.
                The job role is ${role}.
                The job experience level is ${level}.
                The tech stack used in the job is: ${techstack}.
                The focus between behavioural and technical questions should lean towards: ${type}.
                The amount of questions required is: ${amount}.
                Please return only the questions, without any additional text.
                The questions are going to be read by a voice assistant so do not use "/" or "*" or any other special characters which might break the voice assistant.
                Return the questions formatted like this:
                ["Question 1", "Question 2", "Question 3"]
                
                Thank you! <3
            `,
        });

        const interview = {
            role: role,
            type: type,
            level: level,
            techstack: techstack.split(","),
            questions: JSON.parse(questions),
            userId: userid,
            finalized: true,
            coverImage: getRandomInterviewCover(),
            createdAt: new Date().toISOString(),
        };

        await db.collection("interviews").add(interview);

        return Response.json({ success: true }, { status: 200 });
        
    } catch (error: unknown) { // Use unknown for safety
        console.error("Error:", error);
        
        let errorMessage: string;
        
        // 🚨 FIX: Safely serialize the error object.
        if (error instanceof Error) {
            errorMessage = error.message; 
        } else if (typeof error === 'object' && error !== null) {
            // Attempt to stringify the object if it's not a standard Error
            errorMessage = JSON.stringify(error);
        } else {
            errorMessage = String(error);
        }

        return Response.json(
            { success: false, error: errorMessage }, 
            { status: 500 }
        );
    }
}
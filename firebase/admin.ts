import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const initFirebaseAdmin = () => {
  // Check if Firebase app is already initialized
  if (!getApps().length) {
    const app = initializeApp({
      credential: cert({
        projectId: "intprep-cb3ba",
        clientEmail: "firebase-adminsdk-fbsvc@intprep-cb3ba.iam.gserviceaccount.com",
        privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCYTKfsMjTW9Q38\nPang4/uT/hwCEwTBZsw0xOXXPm+Tkb0TYT/cSpA8WjFhoYHLB0Ogpf1uoouv/1q/\n9T9YfAG5nUEhv1CipPnAAu+GYCAja1tipKXoF8WrgZfRZjk/pusJD18nqqZWWTGV\nJFpmna8XRozgfOKw18abIUXKG1q/QquWRcRz+nrLGWlDZatRWQxlf3/Mb9yqE2Wt\nDuRG05Ao717Qt50vHYz09vCNsfuecSl5w1E5SL3HYG2bEWwjOFnhRMjuFsUxlKeZ\nJMbT9c0wR8se2f+xscFVQUxYGcnQ4aQV2zJZn9cxXB8EHHdwDcX/cjROk8fY0fPz\nj3Hub7TpAgMBAAECggEACnX9dMJQEdG8N66um/Vc4uHp35SZ14TtktRRazLtLAgv\nIgUkg0eV16dkS+3xgdYKZZ7xJOfCS4DxJU09oCDIZ4zvG9fNvJYzV2Z8OFEi8/vc\nR47CnIoBeFHK8UWhugcHjtRA93MHwNeYicN4+CJtk94zL/o0AeyYRjCHYCX32jop\nd8s3VCkdlo7HYiBhenMgoEwEvN3IwuF8bWfXJpWb6DZZjp0Mggn0fN+DQLLD3TCw\nHJVAY/pc+T7vOBrzVI3yOy3ZabK0amLctIc93edhOiFMKMK20Un5u6f7AbgRn8My\n1I8666eFEvP/UGVVuvuf/2wfkttxRK6qGG74mGAlGQKBgQDKZTv2sicRqZmhuuES\nhj/VY7l8BDswQ8Fg/47ISEf5v9SEt8tB5hMAHHCaJvAlCMxOQPcsgEjBwrAcyprY\niXBPW37wmLrH2JlEfhf8qivHt6bBaBbBUYgXpZe9c9/Q/sUpr2FaCstLYqq0mD4r\nuvS3udS+7TeGE8wx1U34/VvwXQKBgQDAotMWgDN6cBnX6s14PrWEfxtKDSjHxe7g\nX1iNmKXj7zfP1ZyW79fDiTg4MQOa0Rk5NmNj+jcfYp1Z/x2FnESZM7u+0xeRkuqp\nhFG41ovFEME1ulpJJv3mcbgFtbsh6zq6R2vpt3ltcL1mawkGvAtSoHyAq4vZk6nI\npxS+GrE9/QKBgCkoQvRcsAMwePRhe0l4EV0EZYCpn5ul+5oM/e0Ofcx0zPOcKHIj\nJjP8lI1UY7s0Oc+j+F+NSr5UJ9oC/VARSsxob7zfYgQnsKsz9Q7FUBfR6dAkqZPw\nT3t3ig7VlGr8k/1xE5vq3AJdcxc8alAcOY1u9atJs+PI/NoZZTy/0MVlAoGBAI5P\nu+JDk8RATNdWf7T1nuPjgyWR0y7C61aXGbSBsQxTDchc5vIa/itWlFHu49rb3uaF\nZ6fUkiR9lgGGlyi96W/E6E5xZFgHUZUqS7VhyqArYJFwuoKQa8JzAKA3QagtP5We\nbfqbsPlI8KNZL7Hp+fNw3ImyMf7rN+MkjA5lacuBAoGAKJJZRPqHdBcHjQv02WnT\nAbNTTdVpQxMpgksjXKBhctSdDNpywl0HnXc8ppbO3Tx0ZgEXi3brr29pIt2iw3hx\nx8cC6VnbLn+acntmdXymaS0Kj6EbhkJjltIWWLpB2apr0tlYMLwOpjJliq05vlCH\nCVGdNs/cdKAyNQF9mXUMj3o=\n-----END PRIVATE KEY-----\n".replace(/\\n/g, "\n"),
      }),
    });

    return {
      auth: getAuth(app),
      db: getFirestore(app),
    };
  }

  // If already initialized
  return {
    auth: getAuth(),
    db: getFirestore(),
  };
};
//export default initFirebaseAdmin;
export const { auth, db } = initFirebaseAdmin();
// const db = initFirebaseAdmin();
// (async () => {
//   const testDoc = await db.collection('test').doc('connection').set({ working: true });
//   console.log("Firestore write successful ✅",testDoc);
// })();


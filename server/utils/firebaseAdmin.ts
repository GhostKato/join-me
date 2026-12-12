import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

export const useAdminDb = () => {
  if (!getApps().length) {
    const config = useRuntimeConfig();
    initializeApp({
      credential: cert({
        projectId: config.firebaseAdminProjectId,
        clientEmail: config.firebaseAdminClientEmail,
        privateKey: config.firebaseAdminPrivateKey?.replace(/\\n/g, "\n"),
      }),
    });
  }

  return getFirestore();
};

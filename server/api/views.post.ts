import { FieldValue } from "firebase-admin/firestore";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const id = String(body.id || "");

  if (!id || id === "preview") return { ok: false };

  const db = useAdminDb();
  const adRef = db.collection("ads").doc(id);
  const adDoc = await adRef.get();

  if (!adDoc.exists) return { ok: false };

  await adRef.update({
    views: FieldValue.increment(1),
  });

  return { ok: true };
});

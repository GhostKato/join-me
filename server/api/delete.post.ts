export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = useAdminDb();

  const id = String(body.id || "");
  const token = String(body.token || "");

  if (!id || !token) {
    throw createError({
      statusCode: 400,
      statusMessage: "Неверная ссылка для удаления",
    });
  }

  const secretRef = db.collection("ad_secrets").doc(id);
  const secretDoc = await secretRef.get();

  if (!secretDoc.exists || secretDoc.data()?.deleteToken !== token) {
    throw createError({
      statusCode: 403,
      statusMessage: "Ссылка недействительна или объявление уже удалено",
    });
  }

  await db.collection("ads").doc(id).delete();
  await secretRef.delete();

  return { ok: true };
});

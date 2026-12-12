export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = useAdminDb();

  const adId = String(body.adId || "");
  const senderEmail = String(body.email || "").trim();
  const text = String(body.text || "").trim();

  if (!adId || !senderEmail.includes("@") || text.length < 5) {
    throw createError({
      statusCode: 400,
      statusMessage: "Проверь почту и текст сообщения",
    });
  }

  const adDoc = await db.collection("ads").doc(adId).get();
  const secretDoc = await db.collection("ad_secrets").doc(adId).get();

  if (!adDoc.exists || !secretDoc.exists) {
    throw createError({
      statusCode: 404,
      statusMessage: "Объявление не найдено",
    });
  }

  const ad = adDoc.data()!;
  const secret = secretDoc.data()!;

  await sendMail({
    to: secret.email,
    replyTo: senderEmail,
    subject: `Новый отклик на объявление «${ad.title}» — Join Me`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.5; color: #1e293b;">
        <h3>Новый отклик на Join Me!</h3>
        <p>Кто-то откликнулся на твоё объявление <b>«${ad.title}»</b>:</p>
        <blockquote style="background: #f8fafc; border-left: 4px solid #4f46e5; padding: 12px 16px; margin: 16px 0;">
          ${text.replace(/\n/g, "<br>")}
        </blockquote>
        <p>Чтобы ответить человеку, просто нажми <b>«Ответить»</b> в этом письме (ответ уйдёт на <b>${senderEmail}</b>).</p>
      </div>
    `,
  });

  return { ok: true };
});

import crypto from "node:crypto";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = useAdminDb();
  const config = useRuntimeConfig();

  const name = String(body.name || "").trim();
  const age = Number(body.age);
  const gender = String(body.gender || "any").trim();
  const lookingFor = String(body.lookingFor || "any").trim();
  const city = String(body.city || "").trim();
  const category = String(body.category || "").trim();
  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const email = String(body.email || "")
    .trim()
    .toLowerCase();

  if (!name || !city || !title || !description || !email.includes("@")) {
    throw createError({
      statusCode: 400,
      statusMessage: "Заполни все поля правильно",
    });
  }

  const deleteToken = crypto.randomBytes(24).toString("hex");

  const adRef = await db.collection("ads").add({
    name,
    age,
    gender,
    lookingFor,
    city,
    category,
    title,
    description,
    views: 0,
    createdAt: Date.now(),
  });

  await db.collection("ad_secrets").doc(adRef.id).set({
    email,
    deleteToken,
  });

  const deleteUrl = `${config.public.siteUrl}/delete?id=${adRef.id}&token=${deleteToken}`;

  await sendMail({
    to: email,
    subject: `Объявление «${title}» опубликовано на Join Me`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.5; color: #1e293b;">
        <h2>Привет, ${name}!</h2>
        <p>Твоё объявление <b>«${title}»</b> успешно опубликовано на Join Me.</p>
        <p>Все отклики от людей будут приходить на эту почту.</p>
        <p style="margin-top: 20px;">
          Если найдёшь компанию и захочешь удалить объявление, просто перейди по ссылке:<br>
          <a href="${deleteUrl}" style="color: #4f46e5;">Удалить моё объявление</a>
        </p>
      </div>
    `,
  });

  return { id: adRef.id };
});

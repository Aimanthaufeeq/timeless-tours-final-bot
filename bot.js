// 🌴 Timeless Tours Auto-Reply Bot v3.2 — Persistent Cloud Version
// WhatsApp Web.js + 8-Language Auto-Reply + Disk Persistence + Web QR Support

const express = require("express");
const { Client, LocalAuth } = require("whatsapp-web.js");
const QRCode = require("qrcode");
const fs = require("fs");

// -------------------- KEEP-ALIVE SERVER --------------------
const app = express();
app.get("/", (req, res) => {
  res.send("🌴 Timeless Tours WhatsApp Bot is running with persistent auth 🚀");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Render keep-alive server active on port ${PORT}`);
});

// -------------------- BOT INITIALIZATION --------------------
console.log("🚀 Starting Timeless Tours Auto-Reply Bot with persistent session...");

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: "/data/.wwebjs_auth" }), // Persistent session
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
  restartOnAuthFail: true,
});

// -------------------- QR HANDLING (WEB QR PAGE) --------------------
let latestQR = null;

client.on("qr", (qr) => {
  latestQR = qr;
  console.log("🔗 New QR generated — visit /qr to scan it from your browser");
});

app.get("/qr", async (req, res) => {
  if (!latestQR)
    return res.send("<h2>No QR generated yet. Please wait...</h2>");
  const qrImage = await QRCode.toDataURL(latestQR);
  res.send(`
    <html>
      <body style="text-align:center; font-family:sans-serif">
        <h2>📱 Scan this WhatsApp QR Code to connect</h2>
        <img src="${qrImage}" style="width:300px; height:300px;"/>
        <p>After scanning, this page will stop showing the QR.</p>
      </body>
    </html>
  `);
});

// -------------------- LANGUAGE KEYWORDS --------------------
const languageKeywords = {
  en: [
    "hi", "hello", "hey", "good morning", "good afternoon", "good evening",
    "how are you", "whats up", "sup", "morning", "afternoon", "evening",
    "greetings", "assalaam", "assalam", "salaam", "assalaam alaikum", "salaam alaikum"
  ],
  zh: [
    "你好", "您好", "哈喽", "喂", "早上好", "下午好", "晚上好",
    "nǐ hǎo", "ni hao", "zǎo shàng hǎo", "xià wǔ hǎo", "ninhao", "halo", "we"
  ],
  it: ["ciao", "buongiorno", "buonasera", "salve", "come stai", "tutto bene", "grazie"],
  es: ["hola", "buenos días", "buenas tardes", "buenas noches", "qué tal", "como estás", "gracias"],
  hi: ["namaste", "namaskar", "pranam", "hello ji", "kaise ho", "नमस्ते", "नमस्कार", "कैसे हो"],
  ru: ["привет", "здравствуйте", "доброе утро", "добрый день", "добрый вечер", "privet", "zdravstvuyte"],
  fr: ["bonjour", "salut", "bonsoir", "merci", "comment ça va", "ça va", "au revoir", "bienvenue"],
  ar: ["السلام عليكم", "مرحبا", "اهلا", "اهلاً", "كيف حالك", "صباح الخير", "مساء الخير", "شكرا", "شكراً"]
};

// -------------------- AUTO-REPLY MESSAGES --------------------
const messages = {
  en: `Thanks for contacting Timeless Tours!

We've received your message and will reply soon.

🕒 Business Hours:
Sunday–Thursday | 8:00 AM – 5:00 PM (GMT+5)
Replies usually within 1 hour during business hours.

✅ Explore tours & offers:
www.thetimelesstours.com

We look forward to helping plan your next adventure! 🌊🏝️

— Timeless Tours Team`,
  zh: `感谢您联系 Timeless Tours！

我们已收到您的消息，会尽快回复您。

🕒 营业时间：
星期日–星期四 | 上午8:00 – 下午5:00 (GMT+5)
营业时间内通常1小时内回复。

✅ 查看行程和优惠：
www.thetimelesstours.com

我们期待帮助您规划下一次旅行！🌊🏝️

— Timeless Tours 团队`,
  it: `Grazie per aver contattato Timeless Tours!

Abbiamo ricevuto il tuo messaggio e ti risponderemo presto.

🕒 Orari di apertura:
Domenica–Giovedì | 8:00 – 17:00 (GMT+5)
Rispondiamo di solito entro 1 ora durante l'orario di lavoro.

✅ Esplora tour e offerte:
www.thetimelesstours.com

Non vediamo l'ora di aiutarti a pianificare la tua prossima avventura! 🌊🏝️

— Il team di Timeless Tours`,
  es: `¡Gracias por contactar con Timeless Tours!

Hemos recibido tu mensaje y te responderemos pronto.

🕒 Horario de atención:
Domingo–Jueves | 8:00 AM – 5:00 PM (GMT+5)
Respondemos generalmente dentro de 1 hora durante el horario laboral.

✅ Explora tours y ofertas:
www.thetimelesstours.com

¡Esperamos ayudarte a planear tu próxima aventura! 🌊🏝️

— Equipo de Timeless Tours`,
  hi: `Timeless Tours से संपर्क करने के लिए धन्यवाद!

हमने आपका संदेश प्राप्त कर लिया है और जल्द ही उत्तर देंगे।

🕒 कार्य समय:
रविवार–गुरुवार | सुबह 8:00 – शाम 5:00 (GMT+5)
कार्य समय के दौरान सामान्यतः 1 घंटे के भीतर उत्तर दिया जाता है।

✅ टूर और ऑफ़र देखें:
www.thetimelesstours.com

हम आपकी अगली यात्रा की योजना बनाने में मदद करने के लिए उत्साहित हैं! 🌊🏝️

— Timeless Tours टीम`,
  ru: `Спасибо, что связались с Timeless Tours!

Мы получили ваше сообщение и ответим в ближайшее время.

🕒 Рабочие часы:
Воскресенье–Четверг | 8:00 – 17:00 (GMT+5)
Обычно отвечаем в течение 1 часа в рабочее время.

✅ Изучите туры и предложения:
www.thetimelesstours.com

Мы с нетерпением ждем возможности помочь спланировать ваше следующее путешествие! 🌊🏝️

— Команда Timeless Tours`,
  fr: `Merci d’avoir contacté Timeless Tours !

Nous avons bien reçu votre message et nous vous répondrons bientôt.

🕒 Heures d’ouverture :
Dimanche–Jeudi | 8h00 – 17h00 (GMT+5)
Réponse généralement sous 1 heure pendant les heures de bureau.

✅ Découvrez nos circuits et offres :
www.thetimelesstours.com

Nous avons hâte de vous aider à planifier votre prochaine aventure ! 🌊🏝️

— L’équipe Timeless Tours`,
  ar: `\u202Bشكرًا لتواصلك مع Timeless Tours!

لقد استلمنا رسالتك وسنقوم بالرد قريبًا إن شاء الله.

🕒 ساعات العمل:
من الأحد إلى الخميس | 8:00 صباحًا – 5:00 مساءً (GMT+5)
عادةً نرد خلال ساعة واحدة في أوقات الدوام.

✅ استكشف الجولات والعروض:
www.thetimelesstours.com

نتطلع لمساعدتك في تخطيط رحلتك القادمة! 🌊🏝️

— فريق Timeless Tours\u202C`
};

// -------------------- LANGUAGE DETECTION --------------------
function detectLanguage(text) {
  text = text.toLowerCase();
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[\u4E00-\u9FFF]/.test(text)) return "zh";
  if (/[\u0400-\u04FF]/.test(text)) return "ru";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  for (const [lang, words] of Object.entries(languageKeywords)) {
    if (words.some(w => text.includes(w.toLowerCase()))) return lang;
  }
  return "en";
}

// -------------------- WHATSAPP EVENT HANDLERS --------------------
client.on("ready", () => console.log("✅ Timeless Tours Smart Bot is online and ready!"));
client.on("disconnected", reason => {
  console.log(`⚠️ Bot disconnected: ${reason}. Attempting restart...`);
  setTimeout(() => client.initialize(), 3000);
});

// -------------------- MESSAGE HANDLER --------------------
client.on("message", async msg => {
  try {
    const chat = await msg.getChat();
    const detected = detectLanguage(msg.body);
    const reply = messages[detected] || messages.en;

    console.log(`📩 New message (${detected.toUpperCase()}): ${msg.body}`);
    await chat.sendStateTyping();
    await new Promise(r => setTimeout(r, 700));
    await chat.sendMessage(reply);
    await chat.clearState();
  } catch (err) {
    console.error("❌ Error processing message:", err.message);
  }
});

// -------------------- DISK VERIFICATION --------------------
try {
  const path = "/data/.wwebjs_auth";
  if (!fs.existsSync(path)) {
    console.log("⚠️ Auth folder not found yet. Creating one at:", path);
    fs.mkdirSync(path, { recursive: true });
  } else {
    console.log("✅ Persistent auth folder detected:", path);
  }
  fs.writeFileSync("/data/test.txt", "Render disk is mounted and working!");
  console.log("📂 Disk test successful!");
} catch (err) {
  console.error("❌ Disk verification failed:", err.message);
}

// -------------------- START CLIENT --------------------
client.initialize();

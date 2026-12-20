const { onRequest } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();
const OPTS = { cors: true, region: "asia-northeast3", maxInstances: 5 };

// 내 폰 토큰 등록 (ADMIN_KEY 필요)
exports.registerOwner = onRequest(OPTS, async (req, res) => {
  const { key, token } = req.body || {};
  if (!key || key !== process.env.ADMIN_KEY || !token) return res.status(403).send("no");
  await db.doc("config/owner").set({ token });
  res.send("ok");
});

// 검색어 알림 보내기
exports.notifySearch = onRequest(OPTS, async (req, res) => {
  const q = String((req.body && req.body.q) || "").trim().slice(0, 100);
  if (!q) return res.status(400).send("empty");
  const snap = await db.doc("config/owner").get();
  if (!snap.exists) return res.status(200).send("no owner");
  try {
    await admin.messaging().send({
      token: snap.data().token,
      data: { title: "새 검색어", body: q },
    });
  } catch (e) {
    console.error(e);
  }
  res.send("ok");
});

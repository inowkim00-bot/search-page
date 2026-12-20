importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");
// ↓ firebaseConfig는 index.html과 같은 값으로 채우기
firebase.initializeApp({
  apiKey: "AIzaSyAKXVxwpI-IMzalQW2NiIAcDAdKp396bGk", authDomain: "search-page-367f7.firebaseapp.com", projectId: "search-page-367f7",
  messagingSenderId: "160684071297", appId: "1:160684071297:web:83eb4004b2af702cd7f080"
});
const messaging = firebase.messaging();
// data 메시지를 직접 알림으로 표시
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || "알림", { body: d.body || "" }));
});

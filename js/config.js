// =============================================================
//  config.js — 사이트 설정
//  Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 받은 값을 붙여 넣으세요.
//  apiKey가 "여기에"로 남아 있으면 '데모 모드'로 동작합니다.
//  (데모 모드: 입력 내용이 내 브라우저에만 저장되고, 메일 없이 바로 로그인)
// =============================================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDqi3jKL5B4xRk-F6KzRqPNWTHE2pUPB5k",
  authDomain: "hanki-guide.firebaseapp.com",
  projectId: "hanki-guide",
  storageBucket: "hanki-guide.firebasestorage.app",
  messagingSenderId: "442434069091",
  appId: "1:442434069091:web:060b80b0dc88f4d8098e56",
};

// Firestore 데이터베이스 이름 (콘솔 Firestore 목록의 "이름" 칸). 이 프로젝트는 admins
const FIRESTORE_DB = "admins";

// 카카오 개발자 콘솔 > 내 애플리케이션 > 앱 키 > JavaScript 키
const KAKAO_JS_KEY = "e5af70c56f2c8075a6abb17456dfdb79";

const SITE = {
  name: "한 끼 가이드",
  allowedEmail: /\.(ac\.kr|edu)$/i,  // 대학 이메일: .ac.kr(국내 대학) + .edu(한동대 등)
  minRaters: 5,                // 이 인원 이상 채점해야 별이 붙음
  hankiPrice: 12000,           // '한 끼 추천' 배지 가격 기준
};

const DEMO_MODE = FIREBASE_CONFIG.apiKey.startsWith("여기에");

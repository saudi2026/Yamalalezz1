// ===============================================
//  إعدادات صفحة «رسالة إلى بطل» — حملة يامال العز
// ===============================================

// 1) الصقي هنا إعدادات مشروع Firebase (من Project settings › Your apps › Web app)
//    إذا بقيت فارغة تعمل الصفحة في «وضع التجربة» برسائل نموذجية ولا تحفظ شيئًا.
export const firebaseConfig = {
  apiKey: "AIzaSyCSPf3i3EqeoiVOcFD5PVJHCK_USYu5mIg",
  authDomain: "saudi-soldiers3.firebaseapp.com",
  projectId: "saudi-soldiers3",
  storageBucket: "saudi-soldiers3.firebasestorage.app",
  messagingSenderId: "1013703984443",
  appId: "1:1013703984443:web:e2e75aae562065e995231e"
};

// 2) بيانات المدرسة
export const SCHOOL = {
  name: "الإبتدائية الأولى بالدمام (طفولة مبكرة)",
  tagline: "طلاب وطالبات ومنسوبات المدرسة يكتبون لأبطال الوطن",
  creditLabel: "إعداد مسؤولة الوعي الفكري",
  designer: "أ. رهف الشيباني",
  principal: "أ. مها الشغيبي"
};
// شعار المدرسة: ضعي ملفه باسم assets/school-logo.png ليظهر تلقائيًا بجانب اسم المدرسة

// 3) الصفوف التي تظهر للطالبات
export const GRADES = ["أول ابتدائي", "ثاني ابتدائي", "ثالث ابتدائي", "رابع ابتدائي", "خامس ابتدائي", "سادس ابتدائي"];

// 4) كلمات ممنوعة إضافية (تُضاف إلى القائمة المدمجة)
export const EXTRA_BLOCKED_WORDS = [];

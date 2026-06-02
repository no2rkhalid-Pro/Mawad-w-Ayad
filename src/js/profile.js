const menuBtn = document.getElementById("menuBtn");
const menuList = document.getElementById("menuList");
const dropdownContainer = document.getElementById("dropdownContainer");
// عند الضغط على الأيقونة
menuBtn.addEventListener("click", (e) => {
  menuList.classList.toggle("hidden");
});

// عند الضغط في أي مكان خارج القائمة
document.addEventListener("click", (e) => {
  if (!dropdownContainer.contains(e.target)) {
    menuList.classList.add("hidden");
  }
});

// const uploadBtn = document.getElementById("uploadBtn");
// const fileInput = document.getElementById("fileInput");

// // عند الضغط على الزر، تفتح نافذة اختيار الصورة
// uploadBtn.addEventListener("click", () => {
//   fileInput.click();
// });

// // عند اختيار صورة
// fileInput.addEventListener("change", (event) => {
//   const file = event.target.files[0];
//   if (file) {
//     console.log("تم اختيار الصورة:", file.name);
//     // يمكنك هنا رفع الصورة للسيرفر أو عرضها في الصفحة
//   }
// });


const cameraBtn = document.getElementById("cameraBtn");
const imageInput = document.getElementById("imageInput");
// عند الضغط على أيقونة الكاميرا، افتح input الملف
cameraBtn.addEventListener("click", () => {
  imageInput.click();
});

// لن نغير أي شيء في التصميم عند اختيار الصورة
imageInput.addEventListener("change", (event) => {
  // هنا يمكن التعامل مع الصورة إذا أردت، أو تركها بدون تغيير
  // مثال: إذا تريد فقط فتح الكاميرا دون تغيير الصورة، يمكن ترك الكود فارغ
});


const stars = document.querySelectorAll(".star");
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    // لون كل النجوم حتى الرقم المحدد
    stars.forEach((s, i) => {
      s.classList.toggle("text-yellow-400", i <= index);
      s.classList.toggle("text-gray-300", i > index);
    });
  });
});

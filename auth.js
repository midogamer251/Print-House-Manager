// auth.js - معدل
const APP_PASSWORD = "123456";

document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const password = document.getElementById("password").value;
            
            if(password === APP_PASSWORD) {
                localStorage.setItem("loggedIn", "true");
                window.location.href = "dashboard.html";
            } else {
                alert("كلمة المرور غير صحيحة");
            }
        });
    }

    // إضافة حدث تسجيل الخروج لجميع الصفحات
    const logoutButtons = document.querySelectorAll("#logout");
    logoutButtons.forEach(button => {
        button.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("loggedIn");
            window.location.href = "index.html";
        });
    });

    // تحقق من المصادقة عند تحميل الصفحة
    if (window.location.pathname.endsWith("index.html")) {
        // إذا كان في صفحة تسجيل الدخول، تأكد من تسجيل الخروج
        localStorage.removeItem("loggedIn");
    } else {
        // للصفحات الأخرى، تحقق من تسجيل الدخول
        if (localStorage.getItem("loggedIn") !== "true") {
            window.location.href = "index.html";
        }
    }
});
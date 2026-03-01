// إدارة الشريط الجانبي القابل للطي
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.querySelector('.toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    // التحقق مما إذا كان الشريط الجانبي مطويًا أم لا
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    
    if (isCollapsed) {
        sidebar.classList.add('collapsed');
        mainContent.classList.add('expanded');
    }
    
    // إضافة حدث النقر على زر التبديل
    toggleButton.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
        
        // حفظ حالة الشريط الجانبي في التخزين المحلي
        const isNowCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isNowCollapsed);
    });
    
    // إدارة تسجيل الخروج
    document.getElementById('logout')?.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('loggedIn');
        window.location.href = 'index.html';
    });
});
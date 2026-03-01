// init.js - تهيئة النظام
document.addEventListener('DOMContentLoaded', async function() {
    // التحقق من تهيئة قاعدة البيانات
    if (typeof database !== 'undefined') {
        await database.init();
    }
    
    // تهيئة التواريخ الافتراضية
    initializeDefaultDates();
});

function initializeDefaultDates() {
    // تعيين تاريخ اليوم في جميع حقول التاريخ
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            input.value = today;
        }
    });
}

// دالة لتحميل البيانات عند الحاجة
async function loadInitialData() {
    try {
        const [orders, clients, expenses] = await Promise.all([
            database.getOrders(),
            database.getClients(),
            database.getExpenses()
        ]);
        
        return { orders, clients, expenses };
    } catch (error) {
        console.error('خطأ في تحميل البيانات الأولية:', error);
        return { orders: [], clients: [], expenses: [] };
    }
}
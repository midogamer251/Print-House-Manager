// expenses.js - إدارة المصروفات
document.addEventListener("DOMContentLoaded", function() {
    if (!checkAuth()) {
        window.location.href = "index.html";
        return;
    }
    
    initializeExpensesPage();
});

function initializeExpensesPage() {
    // تعيين تاريخ اليوم كقيمة افتراضية
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    document.getElementById("expenseDate").value = todayStr;
    
    setupEventListeners();
    loadExpenses();
}

function setupEventListeners() {
    // زر إضافة مصروف جديد
    document.getElementById("addExpenseBtn")?.addEventListener("click", showExpenseForm);
    
    // حفظ المصروف
    document.getElementById("expenseForm")?.addEventListener("submit", function(e) {
        e.preventDefault();
        saveExpense();
    });
    
    // زر الإلغاء
    document.getElementById("cancelExpenseBtn")?.addEventListener("click", hideExpenseForm);
}

function showExpenseForm() {
    document.getElementById("expenseFormContainer").style.display = "block";
    document.getElementById("expenseForm").reset();
    document.getElementById("expenseId").value = "";
    
    // تعيين تاريخ اليوم كقيمة افتراضية
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    document.getElementById("expenseDate").value = todayStr;
}

function hideExpenseForm() {
    document.getElementById("expenseFormContainer").style.display = "none";
}

function saveExpense() {
    // الحصول على تاريخ المدخلات بدون تعديل التوقيت
    const dateInput = document.getElementById("expenseDate").value;
    
    const expense = {
        id: document.getElementById("expenseId").value || Date.now(),
        date: dateInput, // حفظ التاريخ كما هو بدون تحويل
        type: document.getElementById("expenseType").value,
        amount: parseFloat(document.getElementById("expenseAmount").value),
        notes: document.getElementById("expenseNotes").value
    };

    if (!validateExpense(expense)) return;

    const expenses = getExpenses();
    const existingIndex = expenses.findIndex(e => e.id == expense.id);
    
    if (existingIndex >= 0) {
        expenses[existingIndex] = expense;
    } else {
        expenses.push(expense);
    }
    
    localStorage.setItem("printShopExpenses", JSON.stringify(expenses));
    hideExpenseForm();
    loadExpenses();
    updateReports();
}

function validateExpense(expense) {
    if (!expense.date) {
        alert("الرجاء إدخال تاريخ المصروف");
        return false;
    }
    
    if (!expense.type) {
        alert("الرجاء تحديد نوع المصروف");
        return false;
    }
    
    if (isNaN(expense.amount)) {
        alert("الرجاء إدخال مبلغ صحيح");
        return false;
    }
    
    return true;
}

function loadExpenses() {
    const expenses = getExpenses();
    const tbody = document.getElementById("expensesTable")?.querySelector("tbody");
    
    if (!tbody) return;
    
    tbody.innerHTML = expenses.map(expense => `
        <tr>
            <td>${formatDateForDisplay(expense.date)}</td>
            <td>${expense.type}</td>
            <td>${formatCurrency(expense.amount)}</td>
            <td>${expense.notes || '-'}</td>
            <td>
                <button onclick="editExpense(${expense.id})" class="btn-edit"><i class="fas fa-edit"></i></button>
                <button onclick="deleteExpense(${expense.id})" class="btn-delete"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="5">لا توجد مصروفات</td></tr>';
}

function editExpense(id) {
    const expenses = getExpenses();
    const expense = expenses.find(e => e.id == id);
    
    if (expense) {
        document.getElementById("expenseId").value = expense.id;
        document.getElementById("expenseDate").value = expense.date; // عرض التاريخ كما هو
        document.getElementById("expenseType").value = expense.type;
        document.getElementById("expenseAmount").value = expense.amount;
        document.getElementById("expenseNotes").value = expense.notes || '';
        
        showExpenseForm();
    }
}

function deleteExpense(id) {
    if (confirm("هل أنت متأكد من حذف هذا المصروف؟")) {
        const expenses = getExpenses().filter(e => e.id != id);
        localStorage.setItem("printShopExpenses", JSON.stringify(expenses));
        loadExpenses();
        updateReports();
    }
}

function getExpenses() {
    try {
        return JSON.parse(localStorage.getItem("printShopExpenses")) || [];
    } catch (e) {
        console.error("Error loading expenses:", e);
        return [];
    }
}

function updateReports() {
    if (window.location.pathname.includes("reports.html")) {
        window.generateReport?.();
    }
}

// دالة لعرض التاريخ بدون تعديل التوقيت
function formatDateForDisplay(dateString) {
    if (!dateString) return '-';
    
    try {
        // إذا كان التاريخ مخزناً بصيغة YYYY-MM-DD نعرضه كما هو
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
            const [year, month, day] = dateString.split('-');
            return `${day}/${month}/${year}`;
        }
        
        // إذا كان التاريخ مخزناً ككائن تاريخ
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        
        return date.toLocaleDateString('ar-EG');
    } catch (e) {
        return dateString;
    }
}

function formatCurrency(amount) {
    return amount?.toLocaleString('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 2
    }) || '0.00 ج.م';
}

function checkAuth() {
    return localStorage.getItem("loggedIn") === "true";
}

// للاستخدام في HTML
window.editExpense = editExpense;
window.deleteExpense = deleteExpense;
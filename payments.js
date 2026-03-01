// payments.js - الإصدار المعدل
document.addEventListener("DOMContentLoaded", function() {
    if (!checkAuth()) {
        window.location.href = "index.html";
        return;
    }
    
    initializePaymentsPage();
    loadAllClientsWithDebts();
});

function initializePaymentsPage() {
    // تعيين تاريخ اليوم كقيمة افتراضية
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    document.getElementById("paymentDate").value = todayStr;
    
    setupEventListeners();
}

function setupEventListeners() {
    // زر البحث
    document.getElementById("searchBtn")?.addEventListener("click", searchClient);
    
    // إدخال البحث بالضغط على Enter
    document.getElementById("clientSearch")?.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            searchClient();
        }
    });
    
    // تقديم نموذج الدفع
    document.getElementById("paymentFormElement")?.addEventListener("submit", function(e) {
        e.preventDefault();
        processPayment();
    });
    
    // تصدير البيانات
    document.getElementById("exportDataBtn")?.addEventListener("click", exportAllData);
}

function loadAllClientsWithDebts() {
    const clients = getClients();
    const orders = getOrders();
    const allClientsTbody = document.getElementById("allClientsWithDebt");
    
    if (!allClientsTbody) return;
    
    allClientsTbody.innerHTML = "";
    
    clients.forEach(client => {
        const clientOrders = orders.filter(order => order.clientId == client.id);
        let totalDebt = 0;
        let pendingOrders = [];
        
        clientOrders.forEach(order => {
            const orderTotal = calculateOrderTotal(order);
            const orderPaid = order.paid || 0;
            const orderRemaining = orderTotal - orderPaid;
            
            if (orderRemaining > 0) {
                totalDebt += orderRemaining;
                pendingOrders.push({
                    id: order.id,
                    date: order.date,
                    total: orderTotal,
                    paid: orderPaid,
                    remaining: orderRemaining,
                    status: order.status
                });
            }
        });
        
        if (totalDebt > 0 || client.balance > 0) {
            const row = `
                <tr>
                    <td>${client.name}</td>
                    <td>${client.phone}</td>
                    <td>${formatCurrency(client.balance || 0)}</td>
                    <td>${formatCurrency(totalDebt)}</td>
                    <td>${pendingOrders.length}</td>
                    <td>
                        <button class="view-details" data-client-id="${client.id}">
                            <i class="fas fa-eye"></i> التفاصيل
                        </button>
                        <button class="make-payment" data-client-id="${client.id}">
                            <i class="fas fa-money-bill"></i> دفع
                        </button>
                    </td>
                </tr>
            `;
            allClientsTbody.innerHTML += row;
        }
    });
    
    // إضافة الأحداث للأزرار الجديدة
    document.querySelectorAll(".view-details").forEach(btn => {
        btn.addEventListener("click", function() {
            const clientId = this.getAttribute("data-client-id");
            viewClientDebtDetails(clientId);
        });
    });
    
    document.querySelectorAll(".make-payment").forEach(btn => {
        btn.addEventListener("click", function() {
            const clientId = this.getAttribute("data-client-id");
            showPaymentFormForClient(clientId);
        });
    });
}

function viewClientDebtDetails(clientId) {
    const client = getClients().find(c => c.id == clientId);
    const orders = getOrders().filter(order => 
        order.clientId == clientId && 
        calculateOrderRemaining(order) > 0
    );
    
    if (!client) {
        alert("العميل غير موجود");
        return;
    }
    
    let detailsHTML = `
        <div class="client-debt-details">
            <h3>تفاصيل مديونية: ${client.name}</h3>
            <p><strong>رقم الهاتف:</strong> ${client.phone}</p>
            <p><strong>رصيد الحساب:</strong> ${formatCurrency(client.balance || 0)}</p>
            <hr>
            <h4>الفواتير المعلقة:</h4>
            <table class="debt-details-table">
                <thead>
                    <tr>
                        <th>رقم الفاتورة</th>
                        <th>التاريخ</th>
                        <th>الإجمالي</th>
                        <th>المدفوع</th>
                        <th>المتبقي</th>
                        <th>الحالة</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    let totalDebt = 0;
    
    orders.forEach(order => {
        const orderTotal = calculateOrderTotal(order);
        const orderPaid = order.paid || 0;
        const orderRemaining = orderTotal - orderPaid;
        totalDebt += orderRemaining;
        
        detailsHTML += `
            <tr>
                <td>${order.id}</td>
                <td>${formatDateForDisplay(order.date)}</td>
                <td>${formatCurrency(orderTotal)}</td>
                <td>${formatCurrency(orderPaid)}</td>
                <td>${formatCurrency(orderRemaining)}</td>
                <td>${order.status}</td>
            </tr>
        `;
    });
    
    detailsHTML += `
                </tbody>
            </table>
            <div class="total-debt-summary">
                <h4>إجمالي المديونية: ${formatCurrency(totalDebt)}</h4>
            </div>
            <div class="debt-actions">
                <button class="btn-print-debt" onclick="printDebtDetails('${clientId}')">
                    <i class="fas fa-print"></i> طباعة
                </button>
                <button class="btn-export-debt" onclick="exportDebtDetails('${clientId}')">
                    <i class="fas fa-download"></i> تصدير
                </button>
                <button class="btn-close" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i> إغلاق
                </button>
            </div>
        </div>
    `;
    
    // عرض النافذة المنبثقة
    showModal(detailsHTML, `تفاصيل المديونية - ${client.name}`);
}

function printDebtDetails(clientId) {
    const modalContent = document.querySelector('.modal .client-debt-details');
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <title>تفاصيل المديونية</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h2 { text-align: center; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 10px; border: 1px solid #ddd; text-align: center; }
                th { background-color: #f2f2f2; }
            </style>
        </head>
        <body>
            ${modalContent.innerHTML}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function exportDebtDetails(clientId) {
    const client = getClients().find(c => c.id == clientId);
    const orders = getOrders().filter(order => 
        order.clientId == clientId && 
        calculateOrderRemaining(order) > 0
    );
    
    let csvContent = "رقم الفاتورة,التاريخ,الإجمالي,المدفوع,المتبقي,الحالة\n";
    
    orders.forEach(order => {
        const orderTotal = calculateOrderTotal(order);
        const orderPaid = order.paid || 0;
        const orderRemaining = orderTotal - orderPaid;
        
        csvContent += `${order.id},${formatDateForDisplay(order.date)},${orderTotal},${orderPaid},${orderRemaining},${order.status}\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `مديونية_${client.name}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
}

function showPaymentFormForClient(clientId) {
    const client = getClients().find(c => c.id == clientId);
    if (!client) return;
    
    // تعبئة البيانات في نموذج الدفع
    document.getElementById("clientDetails").setAttribute("data-client-id", clientId);
    document.getElementById("clientName").textContent = client.name;
    document.getElementById("clientPhone").textContent = client.phone;
    document.getElementById("clientBalance").textContent = formatCurrency(client.balance || 0);
    
    // حساب المديونية
    const orders = getOrders().filter(order => 
        order.clientId == clientId && 
        calculateOrderRemaining(order) > 0
    );
    
    let totalDebt = 0;
    const tbody = document.querySelector("#pendingOrdersTable tbody");
    tbody.innerHTML = "";
    
    orders.forEach(order => {
        const orderTotal = calculateOrderTotal(order);
        const orderPaid = order.paid || 0;
        const orderRemaining = orderTotal - orderPaid;
        totalDebt += orderRemaining;
        
        const row = `
            <tr>
                <td>${order.id}</td>
                <td>${formatDateForDisplay(order.date)}</td>
                <td>${formatCurrency(orderTotal)}</td>
                <td>${formatCurrency(orderPaid)}</td>
                <td>${formatCurrency(orderRemaining)}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    document.getElementById("totalDebt").textContent = formatCurrency(totalDebt);
    
    // إظهار الأقسام
    document.getElementById("clientDetails").style.display = "block";
    document.getElementById("paymentForm").style.display = "block";
    
    if (totalDebt > 0) {
        document.getElementById("paymentAmount").max = totalDebt;
        document.getElementById("paymentAmount").value = totalDebt;
    }
}

function searchClient() {
    const searchTerm = document.getElementById("clientSearch").value.trim();
    const rows = document.querySelectorAll("#allClientsWithDebt tr");
    
    rows.forEach(row => {
        const clientName = row.cells[0].textContent.toLowerCase();
        const clientPhone = row.cells[1].textContent;
        
        if (searchTerm === "" || 
            clientName.includes(searchTerm.toLowerCase()) || 
            clientPhone.includes(searchTerm)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

function processPayment() {
    const clientId = document.getElementById("clientDetails").getAttribute("data-client-id");
    const paymentAmount = parseFloat(document.getElementById("paymentAmount").value);
    const paymentDate = document.getElementById("paymentDate").value;
    const paymentNotes = document.getElementById("paymentNotes").value;
    
    if (!clientId) {
        alert("الرجاء اختيار عميل أولاً");
        return;
    }
    
    if (paymentAmount <= 0) {
        alert("الرجاء إدخال مبلغ صحيح");
        return;
    }
    
    const clients = getClients();
    const orders = getOrders();
    const client = clients.find(c => c.id == clientId);
    
    if (!client) {
        alert("العميل غير موجود");
        return;
    }
    
    // الحصول على الفواتير المعلقة مرتبة من الأقدم للأحدث
    const pendingOrders = orders.filter(order => 
        order.clientId == clientId && 
        calculateOrderRemaining(order) > 0
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let remainingPayment = paymentAmount;
    
    // تسديد الفواتير من الأقدم للأحدث
    for (let order of pendingOrders) {
        if (remainingPayment <= 0) break;
        
        const orderRemaining = calculateOrderRemaining(order);
        const paymentForThisOrder = Math.min(remainingPayment, orderRemaining);
        
        // تحديث المبلغ المدفوع في الفاتورة
        order.paid = (order.paid || 0) + paymentForThisOrder;
        remainingPayment -= paymentForThisOrder;
        
        // تحديث رصيد العميل الدائم
        if (client.isRegular) {
            client.balance = (parseFloat(client.balance) || 0) - paymentForThisOrder;
        }
    }
    
    // حفظ التغييرات
    localStorage.setItem("printShopOrders", JSON.stringify(orders));
    localStorage.setItem("printShopClients", JSON.stringify(clients));
    
    // حفظ سجل الدفع
    savePaymentRecord({
        id: Date.now(),
        clientId: clientId,
        clientName: client.name,
        amount: paymentAmount,
        date: paymentDate,
        notes: paymentNotes,
        timestamp: new Date().toISOString()
    });
    
    alert("تم تسديد المدفوعات بنجاح");
    
    // تحديث العرض
    loadAllClientsWithDebts();
    
    // إعادة تعيين النموذج
    document.getElementById("paymentFormElement").reset();
    document.getElementById("paymentDate").value = new Date().toISOString().split('T')[0];
    
    // إخفاء النموذج
    document.getElementById("clientDetails").style.display = "none";
    document.getElementById("paymentForm").style.display = "none";
}

function savePaymentRecord(payment) {
    const payments = getPaymentRecords();
    payments.push(payment);
    localStorage.setItem("printShopPayments", JSON.stringify(payments));
}

function getPaymentRecords() {
    try {
        return JSON.parse(localStorage.getItem("printShopPayments")) || [];
    } catch (e) {
        console.error("Error loading payments:", e);
        return [];
    }
}

function showModal(content, title = "") {
    // إغلاق أي نافذة مفتوحة
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) existingModal.remove();
    
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal">
                ${title ? `<div class="modal-header"><h3>${title}</h3></div>` : ''}
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // إضافة تنسيقات CSS للنافذة المنبثقة
    const style = document.createElement('style');
    style.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .modal {
            background: white;
            border-radius: 12px;
            padding: 20px;
            max-width: 90%;
            max-height: 90%;
            overflow-y: auto;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        .modal-header {
            margin-bottom: 20px;
            border-bottom: 2px solid #D6B54F;
            padding-bottom: 10px;
        }
        .debt-details-table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
        }
        .debt-details-table th, .debt-details-table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: center;
        }
        .debt-details-table th {
            background-color: #f2f2f2;
        }
        .total-debt-summary {
            margin: 20px 0;
            padding: 15px;
            background-color: #f8f9fa;
            border-radius: 8px;
        }
        .debt-actions {
            display: flex;
            gap: 10px;
            justify-content: center;
            margin-top: 20px;
        }
        .btn-print-debt, .btn-export-debt, .btn-close {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
        }
        .btn-print-debt {
            background: #28a745;
            color: white;
        }
        .btn-export-debt {
            background: #17a2b8;
            color: white;
        }
        .btn-close {
            background: #dc3545;
            color: white;
        }
    `;
    document.head.appendChild(style);
}

function exportAllData() {
    const data = {
        orders: getOrders(),
        clients: getClients(),
        expenses: getExpenses(),
        payments: getPaymentRecords(),
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// الدوال المساعدة
function calculateOrderTotal(order) {
    return order.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
}

function calculateOrderRemaining(order) {
    const total = calculateOrderTotal(order);
    const paid = order.paid || 0;
    return total - paid;
}

function formatCurrency(amount) {
    return amount?.toLocaleString('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 2
    }) || '0.00 ج.م';
}

function formatDateForDisplay(dateString) {
    if (!dateString) return '-';
    
    try {
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
            const [year, month, day] = dateString.split('-');
            return `${day}/${month}/${year}`;
        }
        
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        
        return date.toLocaleDateString('ar-EG');
    } catch (e) {
        return dateString;
    }
}

function getClients() {
    try {
        return JSON.parse(localStorage.getItem("printShopClients")) || [];
    } catch (e) {
        console.error("Error loading clients:", e);
        return [];
    }
}

function getOrders() {
    try {
        return JSON.parse(localStorage.getItem("printShopOrders")) || [];
    } catch (e) {
        console.error("Error loading orders:", e);
        return [];
    }
}

function checkAuth() {
    return localStorage.getItem("loggedIn") === "true";
}
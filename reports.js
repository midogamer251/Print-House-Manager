// reports.js - الإصدار المعدل كامل مع التقارير المحسنة
document.addEventListener("DOMContentLoaded", function() {
    if (!checkAuth()) {
        window.location.href = "index.html";
        return;
    }
    
    initializePage();
});

function initializePage() {
    try {
        // تعيين تاريخ اليوم كقيمة افتراضية
        const today = new Date();
        document.getElementById("startDate").value = today.toISOString().split('T')[0];
        document.getElementById("endDate").value = today.toISOString().split('T')[0];
        
        // إعداد الأحداث
        setupEventListeners();
        setupExportFunctionality();
        
        // توليد التقرير الأولي
        generateReport();
    } catch (error) {
        showError("خطأ في تهيئة الصفحة");
        console.error("Initialization error:", error);
    }
}

function setupEventListeners() {
    // تغيير نوع التقرير
    document.getElementById("reportType").addEventListener("change", function() {
        const customDateRange = document.getElementById("customDateRange");
        customDateRange.style.display = this.value === "custom" ? "block" : "none";
    });
    
    // تقديم النموذج
    document.getElementById("reportForm").addEventListener("submit", function(e) {
        e.preventDefault();
        generateReport();
    });
}

function generateReport() {
    showLoading(true);
    
    try {
        const reportType = document.getElementById("reportType").value;
        const { startDate, endDate } = getDateRange(reportType);
        
        console.log("نوع التقرير:", reportType);
        console.log("تاريخ البداية:", startDate);
        console.log("تاريخ النهاية:", endDate);
        
        const orders = safeGetOrders();
        const expenses = safeGetExpenses();
        
        console.log("عدد الأوامر قبل التصفية:", orders.length);
        console.log("عدد المصروفات قبل التصفية:", expenses.length);
        
        const filteredOrders = filterByDateRange(orders, startDate, endDate);
        const filteredExpenses = filterByDateRange(expenses, startDate, endDate);
        
        console.log("عدد الأوامر بعد التصفية:", filteredOrders.length);
        console.log("عدد المصروفات بعد التصفية:", filteredExpenses.length);
        
        updateStatistics(filteredOrders, filteredExpenses);
        renderCharts(filteredOrders, filteredExpenses, startDate, endDate);
        renderOrdersTable(filteredOrders);
        renderExpensesTable(filteredExpenses);
        renderDTFReports(filteredOrders);
        renderAdditionalReports(filteredOrders); // تقارير إضافية للأنواع الجديدة
        
    } catch (error) {
        console.error("Report generation failed:", error);
        showError("فشل توليد التقرير. الرجاء التحقق من البيانات");
    } finally {
        showLoading(false);
    }
}

function getDateRange(reportType) {
    const today = new Date();
    let startDate, endDate;
    
    switch(reportType) {
        case "daily":
            startDate = new Date(today);
            startDate.setHours(0, 0, 0, 0);
            endDate = new Date(today);
            endDate.setHours(23, 59, 59, 999);
            break;
            
        case "monthly":
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            endDate.setHours(23, 59, 59, 999);
            break;
            
        case "custom":
            const startInput = document.getElementById("startDate").value;
            const endInput = document.getElementById("endDate").value;
            
            startDate = startInput ? new Date(startInput) : new Date();
            endDate = endInput ? new Date(endInput) : new Date();
            
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(23, 59, 59, 999);
            break;
            
        default:
            throw new Error("نوع التقرير غير معروف");
    }
    
    return { startDate, endDate };
}

function filterByDateRange(items, startDate, endDate) {
    return items.filter(item => {
        try {
            let itemDate;
            
            if (item.date instanceof Date) {
                itemDate = item.date;
            } else if (typeof item.date === 'string') {
                if (/^\d{4}-\d{2}-\d{2}$/.test(item.date)) {
                    const [year, month, day] = item.date.split('-');
                    itemDate = new Date(year, month - 1, day);
                } else {
                    itemDate = new Date(item.date);
                }
            } else {
                itemDate = new Date(item.date);
            }
            
            if (isNaN(itemDate.getTime())) {
                console.warn("تاريخ غير صالح:", item.date);
                return false;
            }
            
            // المقارنة بدون مراعاة التوقيت الزمني
            const itemDateOnly = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate());
            const startDateOnly = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
            const endDateOnly = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
            
            return itemDateOnly >= startDateOnly && itemDateOnly <= endDateOnly;
        } catch (e) {
            console.warn("خطأ في معالجة تاريخ العنصر:", item, e);
            return false;
        }
    });
}

function updateStatistics(orders, expenses) {
    const totalSales = calculateTotalSales(orders);
    const totalExpenses = calculateTotalExpenses(expenses);
    const netProfit = totalSales - totalExpenses;
    
    updateElementText("totalSales", formatCurrency(totalSales));
    updateElementText("totalExpenses", formatCurrency(totalExpenses));
    updateElementText("netProfit", formatCurrency(netProfit));
}

function renderCharts(orders, expenses, startDate, endDate) {
    // بيانات المبيعات اليومية
    const dailySales = prepareDailySalesData(orders, startDate, endDate);
    renderChart("salesChart", {
        type: "bar",
        data: {
            labels: dailySales.labels,
            datasets: [{
                label: "المبيعات اليومية",
                data: dailySales.values,
                backgroundColor: "rgba(54, 162, 235, 0.7)",
                borderColor: "rgba(54, 162, 235, 1)",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
    
    // بيانات المصروفات اليومية
    const dailyExpenses = prepareDailyExpensesData(expenses, startDate, endDate);
    renderChart("expensesChart", {
        type: "bar",
        data: {
            labels: dailyExpenses.labels,
            datasets: [{
                label: "المصروفات اليومية",
                data: dailyExpenses.values,
                backgroundColor: "rgba(255, 99, 132, 0.7)",
                borderColor: "rgba(255, 99, 132, 1)",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
    
    // بيانات أنواع المبيعات
    const salesByType = prepareSalesByTypeData(orders);
    renderChart("salesTypeChart", {
        type: "pie",
        data: {
            labels: salesByType.labels,
            datasets: [{
                data: salesByType.values,
                backgroundColor: [
                    "rgba(255, 99, 132, 0.7)",
                    "rgba(54, 162, 235, 0.7)",
                    "rgba(255, 206, 86, 0.7)",
                    "rgba(75, 192, 192, 0.7)",
                    "rgba(153, 102, 255, 0.7)",
                    "rgba(255, 159, 64, 0.7)",
                    "rgba(199, 199, 199, 0.7)"
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    rtl: true
                }
            }
        }
    });
    
    // بيانات أنواع المصروفات
    const expensesByType = prepareExpensesByTypeData(expenses);
    renderChart("expensesTypeChart", {
        type: "pie",
        data: {
            labels: expensesByType.labels,
            datasets: [{
                data: expensesByType.values,
                backgroundColor: [
                    "rgba(255, 99, 132, 0.7)",
                    "rgba(54, 162, 235, 0.7)",
                    "rgba(255, 206, 86, 0.7)",
                    "rgba(75, 192, 192, 0.7)"
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    rtl: true
                }
            }
        }
    });
}

function renderOrdersTable(orders) {
    const tbody = document.querySelector("#ordersReportTable tbody");
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => {
        const orderType = order.items.length > 0 ? order.items[0].type : "غير محدد";
        let details = "";
        
        if (orderType === "DTF") {
            details = order.items[0].machine || "غير محدد";
        } else if (orderType === "فنيل" || orderType === "بانر") {
            details = `${order.items[0].width || 0} × ${order.items[0].height || 0} م`;
        } else if (orderType === "خشب ليزر" || orderType === "اكريليك ليزر") {
            details = order.items[0].laserType || "غير محدد";
        } else if (orderType.includes("ورقيات")) {
            details = order.items[0].paperType || "غير محدد";
        }
        
        return `
            <tr>
                <td>${formatDate(order.date)}</td>
                <td>${order.clientName || "غير محدد"}</td>
                <td>${orderType}</td>
                <td>${details}</td>
                <td>${order.items.reduce((sum, item) => sum + (item.quantity || 0), 0)}</td>
                <td>${formatCurrency(calculateOrderTotal(order))}</td>
                <td>${order.status || "قيد التنفيذ"}</td>
            </tr>
        `;
    }).join("") || "<tr><td colspan='7'>لا توجد أوامر</td></tr>";
}

function renderExpensesTable(expenses) {
    const tbody = document.querySelector("#expensesReportTable tbody");
    if (!tbody) return;
    
    tbody.innerHTML = expenses.map(expense => `
        <tr>
            <td>${formatDate(expense.date)}</td>
            <td>${expense.type || "غير محدد"}</td>
            <td>${formatCurrency(expense.amount || 0)}</td>
            <td>${expense.notes || "-"}</td>
        </tr>
    `).join("") || "<tr><td colspan='4'>لا توجد مصروفات</td></tr>";
}

function renderDTFReports(orders) {
    const dtfOrders = orders.filter(o => o.items.some(item => item.type === "DTF"));
    
    // تقرير المكنات
    const machineReport = prepareMachineReport(dtfOrders);
    renderTable("machineReportTable", {
        headers: ["المكنة", "عدد الطلبات", "إجمالي الأمتار", "إجمالي القيمة"],
        data: machineReport
    });
    
    // تقرير العملاء
    const clientReport = prepareClientReport(dtfOrders);
    renderTable("clientReportTable", {
        headers: ["العميل", "عدد الطلبات", "إجمالي الأمتار", "إجمالي القيمة"],
        data: clientReport
    });
}

function renderAdditionalReports(orders) {
    // تقرير الفنيل والبانر
    const vinylBannerReport = prepareVinylBannerReport(orders);
    renderTable("vinylBannerReportTable", {
        headers: ["النوع", "عدد الطلبات", "إجمالي المساحة (م²)", "إجمالي القيمة"],
        data: vinylBannerReport
    });
    
    // تقرير الليزر
    const laserReport = prepareLaserReport(orders);
    renderTable("laserReportTable", {
        headers: ["النوع", "عدد الطلبات", "إجمالي القطع", "إجمالي القيمة"],
        data: laserReport
    });
    
    // تقرير الورقيات
    const paperReport = preparePaperReport(orders);
    renderTable("paperReportTable", {
        headers: ["النوع", "التقنية", "عدد الطلبات", "إجمالي القيمة"],
        data: paperReport
    });
}

function prepareVinylBannerReport(orders) {
    const report = {};
    
    orders.forEach(order => {
        order.items.filter(item => item.type === "فنيل" || item.type === "بانر").forEach(item => {
            if (!report[item.type]) {
                report[item.type] = {
                    count: 0,
                    area: 0,
                    value: 0
                };
            }
            
            report[item.type].count++;
            report[item.type].area += (item.width || 0) * (item.height || 0) * (item.quantity || 1);
            report[item.type].value += item.totalPrice || 0;
        });
    });
    
    return Object.entries(report).map(([type, data]) => [
        type,
        data.count,
        data.area.toFixed(2) + " م²",
        formatCurrency(data.value)
    ]);
}

function prepareLaserReport(orders) {
    const report = {};
    
    orders.forEach(order => {
        order.items.filter(item => item.type === "خشب ليزر" || item.type === "اكريليك ليزر").forEach(item => {
            if (!report[item.type]) {
                report[item.type] = {
                    count: 0,
                    pieces: 0,
                    value: 0
                };
            }
            
            report[item.type].count++;
            report[item.type].pieces += item.quantity || 0;
            report[item.type].value += item.totalPrice || 0;
        });
    });
    
    return Object.entries(report).map(([type, data]) => [
        type,
        data.count,
        data.pieces,
        formatCurrency(data.value)
    ]);
}

function preparePaperReport(orders) {
    const report = {};
    
    orders.forEach(order => {
        order.items.filter(item => item.type.includes("ورقيات")).forEach(item => {
            const key = `${item.type} - ${item.paperType || "غير محدد"}`;
            if (!report[key]) {
                report[key] = {
                    count: 0,
                    value: 0
                };
            }
            
            report[key].count++;
            report[key].value += item.totalPrice || 0;
        });
    });
    
    return Object.entries(report).map(([type, data]) => [
        type.split(" - ")[0],
        type.split(" - ")[1],
        data.count,
        formatCurrency(data.value)
    ]);
}

// ===== دوال مساعدة =====

function safeGetOrders() {
    try {
        return JSON.parse(localStorage.getItem("printShopOrders")) || [];
    } catch (e) {
        console.error("فشل تحميل الأوامر:", e);
        return [];
    }
}

function safeGetExpenses() {
    try {
        const data = JSON.parse(localStorage.getItem("printShopExpenses")) || [];
        return data.map(exp => {
            // معالجة التاريخ بشكل صحيح سواء كان نصاً أو كائن تاريخ
            let expenseDate;
            if (typeof exp.date === 'string') {
                if (/^\d{4}-\d{2}-\d{2}$/.test(exp.date)) {
                    // إذا كان التاريخ بصيغة YYYY-MM-DD
                    const [year, month, day] = exp.date.split('-');
                    expenseDate = new Date(year, month - 1, day);
                } else {
                    // إذا كان التاريخ بصيغة أخرى
                    expenseDate = new Date(exp.date);
                }
            } else if (exp.date instanceof Date) {
                expenseDate = exp.date;
            } else {
                expenseDate = new Date();
            }
            
            return {
                ...exp,
                date: expenseDate
            };
        });
    } catch (e) {
        console.error("فشل تحميل المصروفات:", e);
        return [];
    }
}

function calculateTotalSales(orders) {
    return orders.reduce((sum, order) => {
        return sum + (order.items.reduce((orderSum, item) => {
            return orderSum + (item.totalPrice || 0);
        }, 0));
    }, 0);
}

function calculateTotalExpenses(expenses) {
    return expenses.reduce((sum, expense) => {
        return sum + (expense.amount || 0);
    }, 0);
}

function calculateOrderTotal(order) {
    return order.items.reduce((sum, item) => {
        return sum + (item.totalPrice || 0);
    }, 0);
}

function prepareDailySalesData(orders, startDate, endDate) {
    const result = {};
    const currentDate = new Date(startDate);
    
    // تهيئة جميع التواريخ في النطاق
    while (currentDate <= endDate) {
        const dateStr = formatDate(currentDate);
        result[dateStr] = 0;
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // حساب المبيعات لكل يوم
    orders.forEach(order => {
        try {
            const dateStr = formatDate(order.date);
            if (result.hasOwnProperty(dateStr)) {
                result[dateStr] += calculateOrderTotal(order);
            }
        } catch (e) {
            console.warn("خطأ في معالجة الطلب:", order);
        }
    });
    
    return {
        labels: Object.keys(result),
        values: Object.values(result)
    };
}

function prepareDailyExpensesData(expenses, startDate, endDate) {
    const result = {};
    const currentDate = new Date(startDate);
    
    // تهيئة جميع التواريخ في النطاق
    while (currentDate <= endDate) {
        const dateStr = formatDate(currentDate);
        result[dateStr] = 0;
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // حساب المصروفات لكل يوم
    expenses.forEach(expense => {
        try {
            const dateStr = formatDate(expense.date);
            if (result.hasOwnProperty(dateStr)) {
                result[dateStr] += (expense.amount || 0);
            }
        } catch (e) {
            console.warn("خطأ في معالجة المصروف:", expense, e);
        }
    });
    
    return {
        labels: Object.keys(result),
        values: Object.values(result)
    };
}

function prepareSalesByTypeData(orders) {
    const result = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            const type = item.type || "غير محدد";
            result[type] = (result[type] || 0) + (item.totalPrice || 0);
        });
    });
    
    return {
        labels: Object.keys(result),
        values: Object.values(result)
    };
}

function prepareExpensesByTypeData(expenses) {
    const result = {};
    
    expenses.forEach(expense => {
        const type = expense.type || "أخرى";
        result[type] = (result[type] || 0) + (expense.amount || 0);
    });
    
    return {
        labels: Object.keys(result),
        values: Object.values(result)
    };
}

function prepareMachineReport(orders) {
    const machines = getMachines(); // الحصول على قائمة المكنات
    const report = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            // إذا كان للصنف ماكينة محددة
            if (item.machine) {
                // الحصول على اسم المكنة من ID
                let machineName;
                const machine = machines.find(m => m.id == item.machine);
                
                if (machine) {
                    machineName = machine.name;
                } else {
                    machineName = item.machine; // إذا كانت المكنة نصاً وليس ID
                }
                
                if (!report[machineName]) {
                    report[machineName] = {
                        count: 0,
                        value: 0,
                        meters: 0,
                        pieces: 0
                    };
                }
                
                report[machineName].count++;
                report[machineName].value += (item.totalPrice || 0);
                
                // حساب الأمتار للأنواع التي تستخدم المقاس
                if (item.width && item.height) {
                    report[machineName].meters += (item.width * item.height * (item.quantity || 1));
                } else if (item.rollLength) {
                    report[machineName].meters += (item.rollLength || 0);
                }
                
                // حساب القطع للأنواع التي لا تستخدم المقاس
                report[machineName].pieces += (item.quantity || 1);
            }
        });
    });
    
    return Object.entries(report).map(([machine, data]) => [
        machine,
        data.count,
        data.meters > 0 ? data.meters.toFixed(2) + " م" : data.pieces + " قطعة",
        formatCurrency(data.value)
    ]);
}


function prepareClientReport(orders) {
    const report = {};
    
    orders.forEach(order => {
        order.items.filter(item => item.type === "DTF").forEach(item => {
            if (!report[order.clientName]) {
                report[order.clientName] = {
                    count: 0,
                    meters: 0,
                    value: 0
                };
            }
            
            report[order.clientName].count++;
            report[order.clientName].meters += item.rollLength || 0;
            report[order.clientName].value += (item.totalPrice || 0);
        });
    });
    
    return Object.entries(report).map(([client, data]) => [
        client,
        data.count,
        data.meters.toFixed(2) + " م",
        formatCurrency(data.value)
    ]);
}

function renderChart(canvasId, config) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    
    // تدمير المخطط القديم إن وجد
    if (canvas.chart) {
        canvas.chart.destroy();
    }
    
    // إنشاء المخطط الجديد
    canvas.chart = new Chart(ctx, config);
}

function renderTable(elementId, {headers, data}) {
    const container = document.getElementById(elementId);
    if (!container) return;
    
    container.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${data.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}
                ${data.length === 0 ? `<tr><td colspan="${headers.length}" style="text-align: center;">لا توجد بيانات</td></tr>` : ''}
            </tbody>
        </table>
    `;
}

function formatDate(date) {
    try {
        if (!date) return "غير محدد";
        const d = new Date(date);
        return d.toLocaleDateString("ar-EG");
    } catch (e) {
        console.warn("خطأ في تنسيق التاريخ:", date);
        return "تاريخ غير صالح";
    }
}

function formatCurrency(amount) {
    try {
        if (isNaN(amount)) return "0.00 ج.م";
        return amount.toLocaleString("ar-EG", {
            style: "currency",
            currency: "EGP",
            minimumFractionDigits: 2
        });
    } catch (e) {
        return amount + " ج.م";
    }
}

function updateElementText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}

function showLoading(show) {
    const loader = document.getElementById("loading");
    if (loader) loader.style.display = show ? "block" : "none";
}

function showError(message) {
    const errorElement = document.getElementById("errorAlert");
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
        setTimeout(() => errorElement.style.display = "none", 5000);
    }
}

function checkAuth() {
    return localStorage.getItem("loggedIn") === "true";
}

// إضافة زر تصدير PDF في قسم التقارير
function addExportButtons() {
    const reportSection = document.querySelector('.report-filters');
    const exportButton = document.createElement('button');
    exportButton.className = 'btn-generate';
    exportButton.innerHTML = '<i class="fas fa-file-pdf"></i> تصدير PDF';
    exportButton.style.marginLeft = '10px';
    exportButton.addEventListener('click', exportReportToPDF);
    
    reportSection.querySelector('form').appendChild(exportButton);
}

function exportReportToPDF() {
    // استخدام مكتبة jsPDF لتصدير التقرير
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // إضافة محتوى التقرير إلى PDF
    // ... (تنفيذ تفصيلي لتصدير التقرير)
    
    doc.save('تقرير-المطبعة.pdf');
}
document.getElementById('exportDataBtn').addEventListener('click', async () => {
    await dataManager.exportData();
});

document.getElementById('importDataBtn').addEventListener('click', () => {
    document.getElementById('importFileInput').click();
});

document.getElementById('importFileInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
        if (confirm('هل أنت متأكد من استيراد البيانات؟ سيتم استبدال البيانات الحالية.')) {
            try {
                await dataManager.importData(file);
                alert('تم استيراد البيانات بنجاح');
                location.reload();
            } catch (error) {
                alert('حدث خطأ أثناء استيراد البيانات');
                console.error(error);
            }
        }
    }
});
// إضافة في نهاية reports.js
function setupExportFunctionality() {
    document.getElementById('exportDataBtn')?.addEventListener('click', exportAllData);
    document.getElementById('importDataBtn')?.addEventListener('click', () => {
        document.getElementById('importFileInput').click();
    });
    
    document.getElementById('importFileInput')?.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file) {
            if (confirm('هل أنت متأكد من استيراد البيانات؟ سيتم استبدال البيانات الحالية.')) {
                try {
                    await importData(file);
                    alert('تم استيراد البيانات بنجاح');
                    location.reload();
                } catch (error) {
                    alert('حدث خطأ أثناء استيراد البيانات');
                    console.error(error);
                }
            }
        }
    });
}

function exportAllData() {
    const data = {
        orders: safeGetOrders(),
        clients: getClients(),
        expenses: safeGetExpenses(),
        payments: getPaymentRecords(),
        machines: getMachines(),
        printTypes: getPrintTypes(),
        exportDate: new Date().toISOString(),
        version: "1.0"
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function importData(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                
                // التحقق من صحة البيانات
                if (!data.orders || !data.clients) {
                    throw new Error('تنسيق البيانات غير صالح');
                }
                
                // حفظ البيانات
                localStorage.setItem("printShopOrders", JSON.stringify(data.orders || []));
                localStorage.setItem("printShopClients", JSON.stringify(data.clients || []));
                localStorage.setItem("printShopExpenses", JSON.stringify(data.expenses || []));
                localStorage.setItem("printShopPayments", JSON.stringify(data.payments || []));
                localStorage.setItem("printShopMachines", JSON.stringify(data.machines || []));
                localStorage.setItem("printShopPrintTypes", JSON.stringify(data.printTypes || []));
                
                resolve();
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = reject;
        reader.readAsText(file);
    });
}

function getClients() {
    try {
        return JSON.parse(localStorage.getItem("printShopClients")) || [];
    } catch (e) {
        console.error("Error loading clients:", e);
        return [];
    }
}

function getPaymentRecords() {
    try {
        return JSON.parse(localStorage.getItem("printShopPayments")) || [];
    } catch (e) {
        console.error("Error loading payments:", e);
        return [];
    }
}

function getMachines() {
    try {
        return JSON.parse(localStorage.getItem("printShopMachines")) || [];
    } catch (e) {
        console.error("Error loading machines:", e);
        return [];
    }
}

function getPrintTypes() {
    try {
        return JSON.parse(localStorage.getItem("printShopPrintTypes")) || [];
    } catch (e) {
        console.error("Error loading print types:", e);
        return [];
    }
}
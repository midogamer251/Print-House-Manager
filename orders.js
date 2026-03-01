// orders.js - الإصدار المعدل والمحسن
document.addEventListener("DOMContentLoaded", function() {
    if (!checkAuth()) {
        window.location.href = "index.html";
        return;
    }
    
    initializeOrdersPage();
    setDefaultValues(); // إضافة هذا السطر
});

function initializeOrdersPage() {
    const orderForm = document.getElementById("orderForm");
    if (!orderForm) return;
    
    // إعداد عناصر الصفحة
    const orderTypeSelect = document.getElementById("orderType");
    if (orderTypeSelect) {
        orderTypeSelect.addEventListener("change", handleOrderTypeChange);
    }
    
    // زر إضافة صنف
    const addItemBtn = document.getElementById("addItemBtn");
    if (addItemBtn) {
        addItemBtn.addEventListener("click", addOrderItem);
    }
    
    // زر إضافة مكنة
    const addMachineBtn = document.getElementById("addMachineBtn");
    if (addMachineBtn) {
        addMachineBtn.addEventListener("click", addNewMachine);
    }
    
    // زر إضافة نوع مطبوعات
    const addPrintTypeBtn = document.getElementById("addPrintTypeBtn");
    if (addPrintTypeBtn) {
        addPrintTypeBtn.addEventListener("click", addNewPrintType);
    }
    
    // تقديم النموذج
    orderForm.addEventListener("submit", function(e) {
        e.preventDefault();
        submitOrderForm();
    });
    
    // تحميل البيانات
    loadOrders();
    loadClients();
    loadMachines();
    loadPrintTypes();
    
    // إضافة عميل جديد من صفحة الطلبات
    document.getElementById("addClientBtn")?.addEventListener("click", function() {
        const name = prompt("أدخل اسم العميل:");
        if (!name) return;
        
        const phone = prompt("أدخل رقم الهاتف:");
        if (!phone) return;
        
        const isRegular = confirm("هل هذا العميل دائم؟");
        
        let balance = 0;
        if (isRegular) {
            const balanceInput = prompt("أدخل الرصيد الابتدائي:", "0");
            balance = parseFloat(balanceInput) || 0;
        }
        
        const client = {
            id: Date.now(),
            name: name,
            phone: phone,
            isRegular: isRegular,
            balance: balance
        };
        
        if (saveClient(client)) {
            loadClients();
            alert("تم حفظ العميل بنجاح");
        } else {
            alert("حدث خطأ أثناء حفظ العميل");
        }
    });
}

function handleOrderTypeChange() {
    const orderType = this.value;
    
    // إخفاء جميع الأقسام أولاً
    document.getElementById("dtfFields").classList.add("hidden-section");
    document.getElementById("vinylBannerFields").classList.add("hidden-section");
    document.getElementById("laserFields").classList.add("hidden-section");
    document.getElementById("paperFields").classList.add("hidden-section");
    document.getElementById("otherPrintFields").classList.add("hidden-section");
    
    // إظهار القسم المناسب حسب النوع
    if (orderType === "DTF") {
        document.getElementById("dtfFields").classList.remove("hidden-section");
    } else if (orderType === "فنيل" || orderType === "بانر") {
        document.getElementById("vinylBannerFields").classList.remove("hidden-section");
    } else if (orderType === "خشب ليزر" || orderType === "اكريليك ليزر") {
        document.getElementById("laserFields").classList.remove("hidden-section");
    } else if (orderType.includes("ورقيات")) {
        document.getElementById("paperFields").classList.remove("hidden-section");
    } else {
        // إذا كان نوعاً مخصصاً (ليس من الأنواع الأساسية)
        document.getElementById("otherPrintFields").classList.remove("hidden-section");
        document.getElementById("printTypeName").value = orderType;
    }
}

let currentItems = [];

function addOrderItem() {
    const orderType = document.getElementById("orderType").value;
    if (!orderType) {
        alert("الرجاء اختيار نوع الأمر أولاً");
        return;
    }
    
    // الحصول على القيم مع قيم افتراضية إذا كانت فارغة
    const quantity = parseInt(document.getElementById("quantity").value) || 1;
    const price = parseFloat(document.getElementById("price").value) || 0;
    const design = parseFloat(document.getElementById("design").value) || 0;
    const priceType = document.querySelector('input[name="priceType"]:checked').value;
    const machine = document.getElementById("machine").value; // المكنة لجميع الأصناف

    const newItem = {
        id: Date.now(),
        type: orderType,
        quantity: quantity,
        price: price,
        priceType: priceType,
        design: design,
        machine: machine // إضافة المكنة لجميع الأصناف
    };

    // حساب السعر الإجمالي بناءً على نوع السعر
    if (priceType === "piece") {
        newItem.totalPrice = (price * quantity) + design;
    } else {
        newItem.totalPrice = price + design;
    }

    // إضافة بيانات إضافية حسب نوع المنتج مع قيم افتراضية
    if (orderType === "DTF") {
        newItem.rollLength = parseFloat(document.getElementById("rollLength").value) || 0;
    } else if (orderType === "فنيل" || orderType === "بانر") {
        newItem.width = parseFloat(document.getElementById("width").value) || 0;
        newItem.height = parseFloat(document.getElementById("height").value) || 0;
        newItem.pricePerMeter = parseFloat(document.getElementById("pricePerMeter").value) || 0;
        newItem.area = newItem.width * newItem.height;
        
        // حساب السعر بناءً على المساحة إذا كان سعر المتر مضبوطاً
        if (newItem.pricePerMeter > 0) {
            newItem.totalPrice = (newItem.area * newItem.pricePerMeter * quantity) + design;
        }
    } else if (orderType === "خشب ليزر" || orderType === "اكريليك ليزر") {
        newItem.laserType = document.getElementById("laserType").value;
        newItem.materialThickness = parseFloat(document.getElementById("materialThickness").value) || 0;
    } else if (orderType.includes("ورقيات")) {
        newItem.paperType = document.getElementById("paperType").value;
        newItem.paperSize = document.getElementById("paperSize").value;
    } else {
        // للمطبوعات الأخرى - استخدام سعر القطعة فقط
        newItem.customType = document.getElementById("printTypeName").value || orderType;
        newItem.priceType = "piece"; // إجبار استخدام سعر القطعة للأنواع الجديدة
        newItem.totalPrice = (price * quantity) + design; // حساب السعر بناء على القطعة فقط
        
        // حفظ النوع الجديد إذا لم يكن موجوداً
        if (newItem.customType && !getPrintTypes().includes(newItem.customType)) {
            savePrintType(newItem.customType);
            loadPrintTypes();
        }
    }

    currentItems.push(newItem);
    renderOrderItems();
    
    // إعادة تعيين حقول الصنف بالقيم الافتراضية
    setDefaultValues();
}

function renderOrderItems() {
    const orderItemsBody = document.getElementById("orderItemsBody");
    if (!orderItemsBody) return;
    
    orderItemsBody.innerHTML = currentItems.map(item => `
        <tr>
            <td>${item.type}</td>
            <td>${item.quantity}</td>
            <td>${formatCurrency(item.price)} (${item.priceType === 'piece' ? 'للقطعة' : 'للكمية'})</td>
            <td>${formatCurrency(item.design)}</td>
            <td>${formatCurrency(item.totalPrice)}</td>
            <td class="item-actions">
                <button class="remove-item" data-id="${item.id}">حذف</button>
            </td>
        </tr>
    `).join("") || "<tr><td colspan='6'>لا توجد أصناف</td></tr>";
    
    // إضافة أحداث الحذف
    document.querySelectorAll(".remove-item").forEach(btn => {
        btn.addEventListener("click", function() {
            const itemId = parseInt(this.getAttribute("data-id"));
            removeItem(itemId);
        });
    });
}

function removeItem(itemId) {
    currentItems = currentItems.filter(item => item.id !== itemId);
    renderOrderItems();
}

function submitOrderForm() {
    const clientSelect = document.getElementById("client");
    if (!clientSelect || currentItems.length === 0) {
        alert("الرجاء إضافة صنف واحد على الأقل واختيار عميل");
        return;
    }
    
    const client = getClients().find(c => c.id == clientSelect.value);
    if (!client) {
        alert("الرجاء اختيار عميل صحيح");
        return;
    }
    
    // التحقق من القيم وتصحيحها إذا لزم الأمر
    currentItems = currentItems.map(item => {
        return {
            ...item,
            quantity: item.quantity || 1,
            price: item.price || 0,
            design: item.design || 0,
            rollLength: item.rollLength || 0,
            width: item.width || 0,
            height: item.height || 0,
            pricePerMeter: item.pricePerMeter || 0,
            materialThickness: item.materialThickness || 0,
            totalPrice: item.totalPrice || 0
        };
    });
    
    const newOrder = {
        id: Date.now(),
        clientId: client.id,
        clientName: client.name,
        date: new Date().toISOString().split('T')[0],
        items: [...currentItems],
        status: document.getElementById("status").value,
        paid: parseFloat(document.getElementById("paid").value) || 0,
        notes: document.getElementById("notes").value,
        total: currentItems.reduce((sum, item) => sum + (item.totalPrice || 0), 0)
    };
    
    saveOrder(newOrder);
    document.getElementById("orderForm").reset();
    currentItems = [];
    renderOrderItems();
    setDefaultValues(); // إعادة تعيين القيم الافتراضية بعد الحفظ
    loadOrders();
    
    // تحديث رصيد العميل الدائم
    if (client.isRegular) {
        updateClientBalance(client.id, newOrder.total - newOrder.paid);
    }
    
    alert("تم حفظ الأمر بنجاح");
}

function loadMachines() {
    const machines = getMachines();
    const machineSelect = document.getElementById("machine");
    
    if (machineSelect) {
        // حفظ الخيار الحالي إذا كان موجوداً
        const currentValue = machineSelect.value;
        machineSelect.innerHTML = '<option value="">اختر الماكينة</option>';
        
        machines.forEach(machine => {
            const option = document.createElement("option");
            option.value = machine.id;
            option.textContent = machine.name;
            machineSelect.appendChild(option);
        });
        
        // استعادة الخيار إذا كان لا يزال موجوداً
        if (currentValue && Array.from(machineSelect.options).some(opt => opt.value === currentValue)) {
            machineSelect.value = currentValue;
        }
    }
}

function addNewMachine() {
    const machineName = document.getElementById("newMachineName").value.trim();
    if (!machineName) {
        alert("الرجاء إدخال اسم المكنة");
        return;
    }
    
    const machines = getMachines();
    const newMachine = {
        id: Date.now(),
        name: machineName,
        type: "عام" // نوع عام للمكنة
    };
    
    machines.push(newMachine);
    localStorage.setItem("printShopMachines", JSON.stringify(machines));
    
    document.getElementById("newMachineName").value = "";
    loadMachines();
    alert("تم إضافة المكنة بنجاح");
}

function getMachines() {
    try {
        return JSON.parse(localStorage.getItem("printShopMachines")) || [];
    } catch (e) {
        console.error("Error loading machines:", e);
        return [];
    }
}

function loadPrintTypes() {
    const printTypes = getPrintTypes();
    const orderTypeSelect = document.getElementById("orderType");
    
    if (orderTypeSelect) {
        // حفظ الخيارات الأساسية
        const basicOptions = Array.from(orderTypeSelect.options).filter(opt => 
            !opt.value.startsWith("custom_")
        );
        
        // مسح الخيارات الحالية
        orderTypeSelect.innerHTML = '';
        
        // إضافة الخيارات الأساسية
        basicOptions.forEach(opt => orderTypeSelect.appendChild(opt));
        
        // إضافة الأنواع المخصصة
        printTypes.forEach(type => {
            if (!Array.from(orderTypeSelect.options).some(opt => opt.value === type)) {
                const option = document.createElement("option");
                option.value = type;
                option.textContent = type;
                orderTypeSelect.appendChild(option);
            }
        });
    }
}

function addNewPrintType() {
    const typeName = document.getElementById("newPrintTypeName").value.trim();
    if (!typeName) {
        alert("الرجاء إدخال اسم النوع");
        return;
    }
    
    if (savePrintType(typeName)) {
        document.getElementById("newPrintTypeName").value = "";
        loadPrintTypes();
        alert("تم إضافة النوع بنجاح");
    } else {
        alert("هذا النوع موجود بالفعل");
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

function savePrintType(typeName) {
    const printTypes = getPrintTypes();
    
    // التحقق من عدم وجود النوع مسبقاً
    if (printTypes.includes(typeName)) {
        return false;
    }
    
    printTypes.push(typeName);
    localStorage.setItem("printShopPrintTypes", JSON.stringify(printTypes));
    return true;
}

function loadOrders() {
    try {
        const orders = getOrders();
        const tbody = document.querySelector("#ordersTable tbody");
        
        if (!tbody) {
            console.error("Table body not found");
            return;
        }
        
        tbody.innerHTML = orders.map(order => {
            // حساب الإجماليات
            const totalQuantity = order.items.reduce((sum, item) => sum + (item.quantity || 0), 0);
            const totalDesign = order.items.reduce((sum, item) => sum + (item.design || 0), 0);
            const total = order.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
            const paid = order.paid || 0;
            const remaining = total - paid;

            // نوع الطلب
            const orderType = order.items.length > 1 ? "متعدد" : (order.items[0]?.type || '-');
            
            // المقاس/الطول
            let sizeOrLength = "متعدد";
            if (order.items.length === 1) {
                const item = order.items[0];
                if (item.type === "DTF") {
                    sizeOrLength = `${item.rollLength || 0} م`;
                } else if (item.type === "فنيل" || item.type === "بانر") {
                    sizeOrLength = `${item.width || 0} × ${item.height || 0} م`;
                } else if (item.type === "خشب ليزر" || item.type === "اكريليك ليزر") {
                    sizeOrLength = `${item.materialThickness || 0} مم`;
                } else if (item.type.includes("ورقيات")) {
                    sizeOrLength = item.paperSize || '-';
                } else if (item.customType) {
                    sizeOrLength = item.customType;
                }
            }

            return `
                <tr>
                    <td>${formatDateForDisplay(order.date)}</td>
                    <td>${order.clientName}</td>
                    <td>${orderType}</td>
                    <td>${sizeOrLength}</td>
                    <td>${totalQuantity}</td>
                    <td>${order.items.length === 1 ? formatCurrency(order.items[0].price) : '-'}</td>
                    <td>${formatCurrency(totalDesign)}</td>
                    <td>${formatCurrency(total)}</td>
                    <td>${formatCurrency(paid)}</td>
                    <td>${formatCurrency(remaining)}</td>
                    <td>${order.status || 'قيد التنفيذ'}</td>
                    <td>
                        <button class="edit-order" data-id="${order.id}"><i class="fas fa-edit"></i></button>
                        <button class="delete-order" data-id="${order.id}"><i class="fas fa-trash"></i></button>
                        <button class="order-details" data-id="${order.id}"><i class="fa-solid fa-info"></i></button>
                    </td>
                </tr>
            `;
        }).join('') || '<tr><td colspan="12">لا توجد أوامر</td></tr>';
        
        // إضافة الأحداث للأزرار
        document.querySelectorAll(".edit-order").forEach(btn => {
            btn.addEventListener("click", function() {
                const orderId = this.getAttribute("data-id");
                editOrder(orderId);
            });
        });
        
        document.querySelectorAll(".delete-order").forEach(btn => {
            btn.addEventListener("click", function() {
                const orderId = this.getAttribute("data-id");
                deleteOrder(orderId);
            });
        });
        
        document.querySelectorAll(".order-details").forEach(btn => {
            btn.addEventListener("click", function() {
                const orderId = this.getAttribute("data-id");
                showOrderDetails(orderId);
            });
        });
        
    } catch (e) {
        console.error("Error loading orders:", e);
        alert("حدث خطأ في تحميل الأوامر");
    }
}

function editOrder(id) {
    const orders = getOrders();
    const order = orders.find(o => o.id == id);
    
    if(!order) {
        alert("الأمر غير موجود");
        return;
    }
    
    // ملء بيانات العميل الأساسية
    document.getElementById("client").value = order.clientId;
    document.getElementById("status").value = order.status;
    document.getElementById("paid").value = order.paid || 0;
    document.getElementById("notes").value = order.notes || '';
    document.getElementById("machine").value = order.items[0]?.machine || '';
    
    // مسح الأصناف الحالية وإضافة أصناف الأمر
    currentItems = [...order.items];
    renderOrderItems();
    
    // ملء بيانات الصنف الأول (لإظهار في النموذج)
    if (order.items.length > 0) {
        const firstItem = order.items[0];
        document.getElementById("orderType").value = firstItem.type;
        document.getElementById("orderType").dispatchEvent(new Event('change'));
        
        // إعطاء الوقت لعناصر DOM للتحديث قبل تعبئة البيانات
        setTimeout(() => {
            if (firstItem.type === "DTF") {
                document.getElementById("rollLength").value = firstItem.rollLength;
            } else if (firstItem.type === "فنيل" || firstItem.type === "بانر") {
                document.getElementById("width").value = firstItem.width;
                document.getElementById("height").value = firstItem.height;
                document.getElementById("pricePerMeter").value = firstItem.pricePerMeter;
            } else if (firstItem.type === "خشب ليزر" || firstItem.type === "اكريليك ليزر") {
                document.getElementById("laserType").value = firstItem.laserType;
                document.getElementById("materialThickness").value = firstItem.materialThickness;
            } else if (firstItem.type.includes("ورقيات")) {
                document.getElementById("paperType").value = firstItem.paperType;
                document.getElementById("paperSize").value = firstItem.paperSize;
            } else if (firstItem.customType) {
                document.getElementById("printTypeName").value = firstItem.customType;
                document.getElementById("printWidth").value = firstItem.width;
                document.getElementById("printHeight").value = firstItem.height;
                document.getElementById("printPricePerMeter").value = firstItem.pricePerMeter;
            }
            
            document.getElementById("quantity").value = firstItem.quantity;
            document.getElementById("price").value = firstItem.price;
            document.querySelector(`input[name="priceType"][value="${firstItem.priceType || 'piece'}"]`).checked = true;
            document.getElementById("design").value = firstItem.design || 0;
        }, 100);
    }
    
    // حذف الأمر القديم
    deleteLastOrder(id)
}

function deleteLastOrder(id) {
    const orders = getOrders().filter(order => order.id != id);
    localStorage.setItem("printShopOrders", JSON.stringify(orders));
    loadOrders();
}

function deleteOrder(id) {
    if (!confirm("هل أنت متأكد من حذف هذا الأمر؟")) return;
    const orders = getOrders().filter(order => order.id != id);
    localStorage.setItem("printShopOrders", JSON.stringify(orders));
    loadOrders();
}

function showOrderDetails(orderId) {
    const order = getOrders().find(o => o.id == orderId);
    if (!order) return;
    
    const itemsHtml = order.items.map(item => {
        let details = '';
        if (item.type === "DTF") {
            details = `المكنة: ${item.machine} | الطول: ${item.rollLength} م`;
        } else if (item.type === "فنيل" || item.type === "بانر") {
            details = `المقاس: ${item.width} × ${item.height} م | المساحة: ${item.area} م²`;
        } else if (item.type === "خشب ليزر" || item.type === "اكريليك ليزر") {
            details = `النوع: ${item.laserType} | السمك: ${item.materialThickness} مم`;
        } else if (item.type.includes("ورقيات")) {
            details = `النوع: ${item.paperType} | المقاس: ${item.paperSize}`;
        } else if (item.customType) {
            details = `النوع: ${item.customType} | المقاس: ${item.width} × ${item.height} م | المساحة: ${item.area} م²`;
        }
        
        return `
            <tr>
                <td>${item.customType || item.type}</td>
                <td>${details}</td>
                <td>${item.quantity}</td>
                <td>${item.price} (${item.priceType === 'piece' ? 'للقطعة' : 'للكمية'})</td>
                <td>${item.design || 0}</td>
                <td>${item.totalPrice}</td>
            </tr>
        `;
    }).join('');
    
    const total = order.items.reduce((sum, item) => sum + item.totalPrice, 0);
    const paid = order.paid || 0;
    const remaining = total - paid;
    
    const html = `
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <title>تفاصيل الطلب</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h2 { text-align: center; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 10px; border: 1px solid #ddd; text-align: center; }
                th { background-color: #f2f2f2; }
                .summary { margin-top: 20px; font-size: 18px; }
                .summary div { margin: 10px 0; }
                button { padding: 10px 20px; background-color: #4CAF50; color: white; border: none; cursor: pointer; }
            </style>
        </head>
        <body>
            <div>
                <h2>تفاصيل الطلب #${orderId}</h2>
                <p><strong>العميل:</strong> ${order.clientName}</p>
                <p><strong>التاريخ:</strong> ${formatDateForDisplay(order.date)}</p>
                <p><strong>الحالة:</strong> ${order.status}</p>
                
                <h3>الأصناف</h3>
                <table>
                    <thead>
                        <tr>
                            <th>النوع</th>
                            <th>التفاصيل</th>
                            <th>الكمية</th>
                            <th>السعر</th>
                            <th>التصميم</th>
                            <th>الإجمالي</th>
                        </tr>
                    </thead>
                    <tbody>${itemsHtml}</tbody>
                </table>
                
                <div class="summary">
                    <div><strong>إجمالي الطلب:</strong> ${formatCurrency(total)}</div>
                    <div><strong>المدفوع:</strong> ${formatCurrency(paid)}</div>
                    <div><strong>المتبقي:</strong> ${formatCurrency(remaining)}</div>
                </div>
                
                <div style="text-align:center; margin-top:20px;">
                    <button onclick="window.close()">إغلاق</button>
                </div>
            </div>
        </body>
        </html>
    `;
    
    const win = window.open("", `تفاصيل الطلب ${orderId}`, "width=900,height=600");
    win.document.write(html);
    win.document.close();
}

// الدوال المساعدة
function getOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem("printShopOrders")) || [];
        // تحويل تاريخ الطلب إلى تنسيق صحيح
        return orders.map(order => ({
            ...order,
            date: order.date || new Date().toISOString().split('T')[0] // تأمين وجود تاريخ
        }));
    } catch (e) {
        console.error("Error loading orders:", e);
        return [];
    }
}

function saveOrder(order) {
    try {
        const orders = getOrders();
        orders.push(order);
        localStorage.setItem("printShopOrders", JSON.stringify(orders));
        return true;
    } catch (e) {
        console.error("Error saving order:", e);
        return false;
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

function saveClient(client) {
    try {
        const clients = getClients();
        clients.push(client);
        localStorage.setItem("printShopClients", JSON.stringify(clients));
        return true;
    } catch (e) {
        console.error("Error saving client:", e);
        return false;
    }
}

function updateClientBalance(clientId, amount) {
    const clients = getClients();
    const client = clients.find(c => c.id == clientId);
    
    if (client && client.isRegular) {
        client.balance = (parseFloat(client.balance) || 0) + amount;
        localStorage.setItem("printShopClients", JSON.stringify(clients));
    }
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
        // إذا كان التاريخ مخزناً بصيغة YYYY-MM-DD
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

function checkAuth() {
    return localStorage.getItem("loggedIn") === "true";
}

function setDefaultValues() {
    // تعيين القيم الافتراضية للحقول
    document.getElementById("quantity").value = "1";
    document.getElementById("price").value = "0";
    document.getElementById("design").value = "0";
    document.getElementById("rollLength").value = "0";
    document.getElementById("width").value = "0";
    document.getElementById("height").value = "0";
    document.getElementById("pricePerMeter").value = "0";
    document.getElementById("materialThickness").value = "0";
    document.getElementById("paperSize").value = "A4";
    document.getElementById("printWidth").value = "0";
    document.getElementById("printHeight").value = "0";
    document.getElementById("printPricePerMeter").value = "0";
    document.getElementById("printTypeName").value = "";
    
    // تعيين القيم الافتراضية للعناصر المختارة
    document.getElementById("machine").selectedIndex = 0;
    document.getElementById("laserType").selectedIndex = 0;
    document.getElementById("paperType").selectedIndex = 0;
}
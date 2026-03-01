// وظائف لإدارة الأوامر
function getOrders() {
    try {
        const orders = localStorage.getItem("printShopOrders");
        if (!orders) return [];
        
        const parsed = JSON.parse(orders);
        return parsed.map(order => ({
            ...order,
            date: order.date || new Date().toISOString().split('T')[0],
            items: order.items || [] // دعم الأصناف المتعددة
        }));
    } catch (e) {
        console.error("خطأ في تحميل الأوامر:", e);
        return [];
    }
}

function saveOrder(order) {
    try {
        const orders = getOrders();
        orders.push({
            ...order,
            items: order.items || [] // دعم الأصناف المتعددة
        });
        localStorage.setItem("printShopOrders", JSON.stringify(orders));
    } catch (e) {
        console.error("خطأ في حفظ الأمر:", e);
    }
}

// وظائف لإدارة المصروفات
function getExpenses() {
    try {
        const expenses = localStorage.getItem("printShopExpenses");
        if (!expenses) return [];
        
        const parsed = JSON.parse(expenses);
        return parsed.map(expense => ({
            ...expense,
            date: expense.date || new Date().toISOString().split('T')[0],
            amount: parseFloat(expense.amount) || 0
        }));
    } catch (e) {
        console.error("خطأ في تحميل المصروفات:", e);
        return [];
    }
}

function saveExpense(expense) {
    try {
        const expenses = getExpenses();
        expenses.push({
            ...expense,
            amount: parseFloat(expense.amount) || 0
        });
        localStorage.setItem("printShopExpenses", JSON.stringify(expenses));
    } catch (e) {
        console.error("خطأ في حفظ المصروف:", e);
    }
}

// وظائف لإدارة العملاء
function getClients() {
    try {
        const clients = localStorage.getItem("printShopClients");
        if (!clients) return [];
        return JSON.parse(clients);
    } catch (e) {
        console.error("خطأ في تحميل العملاء:", e);
        return [];
    }
}

// وظائف لإدارة المكنات
function getMachines() {
    try {
        const machines = localStorage.getItem("printShopMachines");
        if (!machines) return [];
        
        return JSON.parse(machines);
    } catch (e) {
        console.error("خطأ في تحميل الماكينات:", e);
        return [];
    }
}

function saveMachine(machine) {
    try {
        const machines = getMachines();
        machines.push(machine);
        localStorage.setItem("printShopMachines", JSON.stringify(machines));
        return true;
    } catch (e) {
        console.error("خطأ في حفظ الماكينة:", e);
        return false;
    }
}
// machines.js - إدارة الماكينات
function getMachines() {
    try {
        return JSON.parse(localStorage.getItem("printShopMachines")) || [];
    } catch (e) {
        console.error("Error loading machines:", e);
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
        console.error("Error saving machine:", e);
        return false;
    }
}

function loadMachines() {
    const machines = getMachines();
    const select = document.getElementById("machine");
    
    if (select) {
        // حفظ الخيار الحالي إذا كان موجوداً
        const currentValue = select.value;
        select.innerHTML = '<option value="">اختر الماكينة</option>';
        
        machines.forEach(machine => {
            const option = document.createElement("option");
            option.value = machine.id;
            option.textContent = `${machine.name} (${machine.type})`;
            select.appendChild(option);
        });
        
        // استعادة الخيار إذا كان لا يزال موجوداً
        if (currentValue && Array.from(select.options).some(opt => opt.value === currentValue)) {
            select.value = currentValue;
        }
    }
}

// للاستخدام في HTML
window.getMachines = getMachines;
window.saveMachine = saveMachine;
window.loadMachines = loadMachines;
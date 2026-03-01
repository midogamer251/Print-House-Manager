// dataManager.js - إدارة حفظ البيانات في ملفات محلية
class DataManager {
    constructor() {
        this.dataFolder = 'printShopData';
        this.init();
    }
    
    async init() {
        // التحقق من دعم نظام الملفات
        if (!window.showDirectoryPicker) {
            console.warn('نظام الملفات غير مدعوم في هذا المتصفح');
            return this.fallbackToLocalStorage();
        }
        
        await this.setupDataFolder();
    }
    
    async setupDataFolder() {
        try {
            // طلب إذن الوصول إلى مجلد البيانات
            this.dataHandle = await window.showDirectoryPicker();
            await this.verifyOrCreateDataFolder();
            await this.loadData();
        } catch (error) {
            console.error('خطأ في إعداد مجلد البيانات:', error);
            this.fallbackToLocalStorage();
        }
    }
    
    async verifyOrCreateDataFolder() {
        try {
            this.dataFolderHandle = await this.dataHandle.getDirectoryHandle(this.dataFolder, { create: true });
        } catch (error) {
            console.error('خطأ في إنشاء مجلد البيانات:', error);
            throw error;
        }
    }
    
    async saveData(key, data) {
        try {
            if (this.dataFolderHandle) {
                // حفظ في ملف
                const fileHandle = await this.dataFolderHandle.getFileHandle(`${key}.json`, { create: true });
                const writable = await fileHandle.createWritable();
                await writable.write(JSON.stringify(data, null, 2));
                await writable.close();
            } else {
                // الرجوع إلى localStorage
                localStorage.setItem(key, JSON.stringify(data));
            }
        } catch (error) {
            console.error(`خطأ في حفظ البيانات ${key}:`, error);
            localStorage.setItem(key, JSON.stringify(data));
        }
    }
    
    async loadData(key) {
        try {
            if (this.dataFolderHandle) {
                // تحميل من ملف
                const fileHandle = await this.dataFolderHandle.getFileHandle(`${key}.json`);
                const file = await fileHandle.getFile();
                const content = await file.text();
                return JSON.parse(content);
            } else {
                // الرجوع إلى localStorage
                return JSON.parse(localStorage.getItem(key)) || [];
            }
        } catch (error) {
            console.error(`خطأ في تحميل البيانات ${key}:`, error);
            return JSON.parse(localStorage.getItem(key)) || [];
        }
    }
    
    fallbackToLocalStorage() {
        console.log('الرجوع إلى نظام التخزين المحلي');
        this.dataFolderHandle = null;
    }
    
    // دالة لتصدير البيانات كملف
    async exportData() {
        const data = {
            orders: await this.loadData('printShopOrders'),
            clients: await this.loadData('printShopClients'),
            expenses: await this.loadData('printShopExpenses'),
            payments: await this.loadData('printShopPayments')
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `printShop-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    // دالة لاستيراد البيانات من ملف
    async importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    
                    await this.saveData('printShopOrders', data.orders || []);
                    await this.saveData('printShopClients', data.clients || []);
                    await this.saveData('printShopExpenses', data.expenses || []);
                    await this.saveData('printShopPayments', data.payments || []);
                    
                    resolve();
                } catch (error) {
                    reject(error);
                }
            };
            reader.readAsText(file);
        });
    }
}

// إنشاء نسخة عامة من مدير البيانات
const dataManager = new DataManager();

// تحديث دوال التخزين الحالية لاستخدام مدير البيانات
async function getOrders() {
    return await dataManager.loadData('printShopOrders');
}

async function saveOrder(order) {
    const orders = await getOrders();
    orders.push(order);
    await dataManager.saveData('printShopOrders', orders);
}

// ... وهكذا لباقي دوال التخزين
// clients.js - الإصدار المعدل مع دعم الفواتير
document.addEventListener("DOMContentLoaded", function() {
    if (!checkAuth()) {
        window.location.href = "index.html";
        return;
    }
    
    loadClients();
    loadClientsTables();
    setupEventListeners();
});

// دالة لإرجاع SVG اللوجو باللون الأزرق
const getLogoSVG = () => {
    return `
        <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" style="margin-left: 15px;">
            <!-- تغيير لون الشعار إلى الأزرق -->
            <style type="text/css">
	.st0{fill:#2c3e50;}
</style>
            <path class="st0"  d="M56.59,8.96c0.13,0.11,0.27,0.22,0.39,0.34c0.13,0.15,0.27,0.3,0.36,0.47c0.09,0.18-0.01,0.3-0.21,0.26
	c-1.11-0.22-2.18-0.06-3.22,0.32c-1.24,0.45-2.45,0.95-3.68,1.42c-0.78,0.29-1.56,0.57-2.34,0.85c-0.11,0.04-0.23,0.07-0.34,0.09
	c-0.25,0.04-0.37-0.09-0.25-0.31c0.2-0.35,0.4-0.71,0.67-1c0.48-0.51,1.05-0.94,1.67-1.29c0.14-0.08,0.26-0.17,0.39-0.26
	C50.01,9.82,50,9.8,49.99,9.78c-0.07,0.01-0.14,0-0.2,0.03c-0.86,0.38-1.73,0.71-2.51,1.25c-0.94,0.66-1.41,1.59-1.52,2.71
	c-0.05,0.47-0.05,0.94-0.04,1.41c0.01,0.31,0.11,0.62,0.37,0.83c0.13,0.1,0.3,0.17,0.46,0.2c0.21,0.03,0.42,0,0.63,0.01
	c0.54,0.01,0.97,0.29,1.16,0.79c0.09,0.25,0.15,0.51,0.2,0.78c0.04,0.21-0.03,0.3-0.24,0.35c-0.1,0.02-0.2,0.03-0.3,0.03
	c-1.08,0-2.16,0-3.24,0c-0.14,0-0.27-0.02-0.41-0.03c-0.22-0.01-0.33-0.14-0.37-0.33c-0.12-0.65-0.41-1.24-0.73-1.81
	c-0.15-0.26-0.21-0.53-0.22-0.82c-0.05-1.13-0.05-2.26-0.3-3.36c-0.11-0.48-0.28-0.96-0.45-1.42c-0.12-0.34-0.1-0.49,0.17-0.72
	c0.72-0.61,1.38-1.28,1.86-2.11c0.18-0.31,0.3-0.64,0.3-1.01c0-0.07-0.02-0.13-0.07-0.21c-0.05,0.08-0.13,0.15-0.16,0.24
	c-0.29,0.77-0.87,1.3-1.5,1.78c-0.5,0.38-1.01,0.73-1.52,1.09C41.1,9.63,41.07,9.69,41.2,10c0.21,0.49,0.4,0.99,0.45,1.52
	c0.04,0.44,0.05,0.88,0.03,1.32c-0.01,0.27-0.12,0.34-0.37,0.25c-0.73-0.24-1.46-0.46-2.17-0.76c-0.69-0.29-1.35-0.67-2.02-1.01
	c-0.63-0.32-1.26-0.63-1.97-0.75c-0.15-0.03-0.3-0.03-0.45-0.05c-0.24-0.04-0.29-0.16-0.13-0.34c0.37-0.42,0.75-0.84,1.13-1.25
	c0.1-0.11,0.24-0.2,0.35-0.3c-0.02-0.03-0.04-0.06-0.07-0.1c-0.12,0.05-0.25,0.07-0.35,0.14C35,9.1,34.36,9.52,33.74,9.96
	c-1.14,0.82-2.25,1.68-3.45,2.41c-1.03,0.62-2.15,0.97-3.33,1.09c-1.02,0.1-2.05,0.15-3.07,0.23c-0.68,0.06-1.35,0.17-1.95,0.52
	c-0.54,0.32-0.92,0.78-1.14,1.37c-0.14,0.37-0.01,0.57,0.38,0.64c0.1,0.02,0.2,0.03,0.3,0.04c0.22,0.02,0.44,0.08,0.59,0.25
	c0.33,0.4,0.44,0.87,0.42,1.38c-0.01,0.2-0.14,0.26-0.31,0.28c-0.04,01.05,0,2.1,0,3.14,0c0.26,0,0.41-0.1,0.52-0.34
	c0.18-0.41,0.37-0.8,0.57-1.2c0.21-0.4,0.19-0.76-0.07-1.14c-0.95-1.42-1.89-2.85-2.82-4.28c-0.13-0.2-0.31-0.27-0.52-0.31
	c-0.58-0.11-1.16-0.22-1.74-0.37c-1.42-0.37-2.49-1.21-3.27-2.45c-0.6-0.94-1.21-1.87-1.87-2.77c-0.41-0.56-0.93-1.04-1.61-1.3
	c-0.03-0.01-0.06-0.02-0.08-0.04c-0.04-0.05-0.08-0.1-0.12-0.16c0.05-0.04,0.1-0.1,0.16-0.11c0.39-0.09,0.78-0.18,1.17-0.24
	c1.88-0.29,3.66,0.1,5.38,0.84c1.36,0.58,2.63,1.32,3.91,2.04c1.53,0.86,3.07,1.69,4.75,2.23c0.81,0.26,1.65,0.42,2.52,0.39
	c1.2-0.04,2.26-0.45,3.19-1.21c0.51-0.42,0.93-0.9,1.22-1.5c0.17-0.39,0.29-0.89,0.26-1.43c-0.02-0.33-0.13-0.63-0.35-0.89
	c-0.28-0.33-0.76-0.41-1.19-0.22c-0.51,0.22-0.82,0.63-1.11,1.08c-0.31,0.48-0.62,0.97-1.09,1.32c-0.49,0.36-1.05,0.54-1.65,0.59
	c-1.19,0.09-2.3-0.24-3.36-0.73c-1.34-0.62-2.67-1.26-4-1.9c-1.39-0.67-2.81-1.26-4.31-1.65c-0.87-0.22-1.74-0.37-2.63-0.44
	c-0.31-0.02-0.62-0.06-0.93-0.07c-1.28-0.06-2.54,0.15-3.78,0.45c-0.98,0.23-1.95,0.51-2.94,0.75c-0.55,0.14-1.11,0.24-1.67,0.35
	c-0.08,0.02-0.17,0-0.29,0c0.06-0.09,0.1-0.15,0.13-0.21c0.03-0.07,0.04-0.16,0.06-0.24c-0.08-0.01-0.15-0.04-0.23-0.03
	c-0.3,0.04-0.6,0.11-0.91,0.13c-0.7,0.04-1.39,0.07-2.09,0.07c-0.7-0.01-1.41-0.06-2.11-0.12c-0.6-0.05-1.19-0.13-1.78-0.19
	c-0.08-0.01-0.16,0.03-0.24,0.05c0.02,0.09,0.03,0.18,0.08,0.25c0.08,0.14,0.17,0.26,0.26,0.4c-0.01,0.02-0.03,0.04-0.04,0.06
	c-0.08-0.04-0.17-0.07-0.25-0.12c-1.01-0.65-2.06-1.22-3.19-1.65c-0.52-0.2-1.05-0.35-1.62-0.3c-0.27,0.02-0.55,0.02-0.82,0
	c-0.41-0.02-0.79,0.06-1.18,0.18c-0.33,0.11-0.66,0.2-0.98,0.3c-0.12,0.04-0.18,0.06-0.24,0.1c-0.13,0.08-0.13,0.17,0.01,0.25
	c0.13,0.07,0.27,0.14,0.4,0.21c0.04,0.02,0.06,0.06,0.14,0.13c-0.15,0-0.25,0.01-0.35,0c-0.42-0.05-0.84-0.13-1.26-0.17
	c-0.91-0.09-1.81,0-2.69,0.2c-0.73,0.17-1.43,0.45-2.09,0.81c-0.16,0.09-0.3,0.22-0.46,0.32c-0.07,0.04-0.17,0.07-0.25,0.06
	c-0.04-0.01-0.06-0.13-0.07-0.21c-0.02-0.17-0.02-0.35-0.04-0.52c0-0.14-0.11-0.24-0.3-0.14c-0.31,0.16-0.61,0.35-0.9,0.56
	c-0.23,0.16-0.44,0.36-0.67,0.54c-0.27,0.22-0.44,0.51-0.57,0.82c-0.07,0.17-0.17,0.31-0.25,0.45c-0.02,0-0.04-0.01-0.06-0.01
	c-0.02-0.07-0.05-0.14-0.07-0.22c-0.06-0.2-0.15-0.26-0.33-0.15c-0.22,0.14-0.43,0.3-0.62,0.48c-0.74,0.68-1.26,1.49-1.55,2.45
	c-0.09,0.29-0.06,0.57,0.03,0.86c0.05,0.18,0.04,0.38,0.01,0.57c-0.1,0.66-0.23,1.31-0.34,1.97c-0.06,0.37,0.05,0.61,0.38,0.78
	c0.42,0.22,0.85,0.37,1.34,0.37c0.26,0,0.53,0.06,0.78,0.14c0.32,0.11,0.63,0.14,0.96,0.09c0.23-0.04,0.45-0.08,0.68-0.13
	c0.12-0.03,0.23-0.09,0.18-0.25c-0.12-0.32-0.03-0.61,0.1-0.91c0.45-1.05,1.22-1.78,2.28-2.2c0.15-0.06,0.3-0.12,0.46-0.17
	c0.08-0.02,0.16-0.02,0.25-0.03c0.01-0.02,0.02-0.04,0.02-0.06z M61.99,8.7c-0.08,0.2-0.13,0.4-0.24,0.57
	c-0.12,0.19-0.31,0.18-0.45,0.01c-0.1-0.12-0.14-0.27-0.07-0.42c0.05-0.12,0.12-0.23,0.2-0.33c0.09-0.12,0.2-0.31,0.36-0.23
	C62.09,8.34,62.06,8.54,61.99,8.7z"/>
<path class="st0" d="M2.64,37.84c-0.41-0.18-0.82-0.37-1.23-0.54c-3.25-1.35-6.59-2.46-10-3.33c-1.99-0.51-3.99-0.96-5.99-1.4
	c-1.05-0.23-2.12-0.4-3.18-0.59c-0.28-0.05-0.28-0.05-0.28-0.33c0-2.24,0.01-4.48,0-6.72c-0.01-1.54-0.57-2.87-1.62-3.99
	c-1.03-1.1-2.28-1.78-3.76-2.03c-0.33-0.06-0.67-0.09-1-0.09c-3.17-0.01-6.34,0-9.51,0c-0.28,0-0.28,0-0.28,0.29
	c0,3.69,0,7.39,0,11.08c0,0.32,0,0.32-0.32,0.32c-0.41,0-0.82,0-1.24,0c-0.31,0-0.31,0-0.31-0.3c0-3.01,0-6.03,0-9.04
	c0-0.69,0-1.38,0-2.08c0-0.25,0-0.26-0.26-0.26c-0.92,0-1.85,0-2.77,0c-0.27,0-0.27,0-0.27,0.28c0,1.39,0,2.78,0,4.17
	c0,0.26,0,0.26-0.26,0.26c-3.04,0-6.09,0-9.13,0c-0.26,0-0.26,0-0.26-0.26c0-0.72,0-1.43,0-2.15c0-0.24-0.01-0.24-0.24-0.24
	c-0.93,0-1.86,0-2.79,0c-0.27,0-0.27,0-0.27,0.27c0,3.45,0,6.9,0,10.35c0,0.3,0,0.3-0.3,0.35c-2.25,0.36-4.48,0.8-6.7,1.32
	c-2.76,0.65-5.49,1.4-8.16,2.35c-1.45,0.52-2.87,1.12-4.3,1.68c-0.1,0.04-0.19,0.09-0.28,0.17c0.05,0,0.1,0.01,0.15,0.01
	c1.45,0,2.91,0,4.36,0c0.12,0,0.24-0.03,0.34-0.07c1.94-0.71,3.88-1.46,5.83-2.14c2.55-0.88,5.15-1.6,7.8-2.11
	c1.57-0.31,3.16-0.55,4.75-0.7c1.09-0.1,2.18-0.19,3.28-0.26c0.83-0.06,1.67-0.09,2.5-0.11c0.98-0.03,1.96-0.05,2.93-0.08
	c0.18,0,0.36-0.02,0.54-0.03c0.15-0.01,0.2,0.05,0.2,0.2c0,0.64,0,1.28,0,1.93c0,0.26,0,0.27,0.26,0.27c0.93,0,1.86,0,2.79,0
	c0.25,0,0.25-0.01,0.25-0.25c0-0.65,0.01-1.3,0-1.95c0-0.18,0.06-0.24,0.24-0.23c0.46,0.01,0.92,0.01,1.38,0.01
	c0.19,0,0.25,0.08,0.25,0.28c-0.01,0.64,0,1.27-0.01,1.91c0,0.18,0.06,0.24,0.24,0.24c0.94-0.01,1.88,0,2.83,0
	c0.23,0,0.24-0.01,0.24-0.25c0-0.6,0-1.2,0-1.8c0-0.16,0.06-0.21,0.21-0.19c0.72,0.08,1.45,0.13,2.18,0.22
	c1.14,0.13,2.28,0.25,3.41,0.43c2.32,0.38,4.64,0.77,6.94,1.22c3.32,0.65,6.62,1.44,9.89,2.34c1.87,0.51,3.73,1.06,5.59,1.6
	c0.11,0.03,0.23,0.06,0.35,0.06c1.62,0,3.23,0,4.85,0c0.04,0,0.09,0,0.13-0.01C2.65,37.88,2.64,37.86,2.64,37.84z M49.49,26.82
	c1.53,0,3.06,0,4.58,0c0.14,0,0.25,0,0.25,0.2c-0.01,1.12,0,2.23,0,3.35c0,0.15-0.06,0.19-0.2,0.2c-0.73,0.03-1.47,0.06-2.2,0.11
	c-1.07,0.07-2.14,0.13-3.2,0.23c-1.27,0.11-2.53,0.25-3.79,0.38c-0.26,0.03-0.26,0.03-0.26-0.23c0-1.32,0-2.64,0-3.96
	c0-0.26,0-0.26,0.26-0.26C52.54,26.82,51.02,26.82,49.49,26.82z M31.63,25.14c-1.44,0-2.88,0-4.32,0c-0.23,0-0.24-0.01-0.24-0.24
	c0-0.85,0-1.71,0-2.56c0-0.17,0.05-0.23,0.23-0.23c2.12,0,4.24,0,6.36,0.01c0.7,0,1.32,0.25,1.82,0.75c0.55,0.56,0.77,1.24,0.73,2.01
	c-0.01,0.26-0.01,0.26-0.26,0.26C28.76,25.14,30.2,25.14,31.63,25.14z M31.63,28.28c1.44,0,2.88,0,4.32,0c0.24,0,0.24,0.01,0.24,0.24
	c0,0.82,0,1.65,0,2.47c0,0.4,0.1,0.39-0.4,0.34c-0.94-0.1-1.87-0.22-2.8-0.31c-0.95-0.09-1.9-0.17-2.85-0.23
	c-0.95-0.07-1.9-0.13-2.85-0.18c-0.19-0.01-0.23-0.08-0.23-0.25c0.01-0.6,0-1.21,0-1.81c0-0.26,0-0.26,0.26-0.26
	C34.5,28.28,33.07,28.28,31.63,28.28z"/>
<path class="st0" d="M67.61,18.81c-2.58,0-5.16,0-7.75,0c-0.3,0-0.3,0-0.3,0.3c0,1.95-0.01,3.9,0,5.86c0.02,1.88,0.71,3.48,2.12,4.73
	c1.05,0.94,2.3,1.45,3.71,1.57c0.3,0.03,0.61,0.04,0.91,0.04c3.02,0,6.04,0,9.06,0c0.29,0,0.29,0,0.29-0.29
	c0-1.69,0-3.38,0-5.07c0-0.28-0.01-0.29-0.3-0.29c-0.85,0-1.71,0-2.56,0c-0.24,0-0.25-0.01-0.25-0.24c0-0.69,0-1.37,0-2.06
	c0-0.24-0.01-0.25-0.24-0.25c-2.24,0-4.48,0-6.72,0c-1.17,0-2.2,1.04-2.21,2.21c-0.01,1.27,0,2.53,0,3.8c0,0.28,0,0.28,0.28,0.28
	c3.87,0,7.73,0,11.6,0c0.4,0,0.4,0,0.4-0.4c0-0.8,0-1.61,0-2.41c0-0.3,0-0.3-0.3-0.3C62.45,18.81,65.03,18.81,67.61,18.81z"/>
<path class="st0" d="M9.04,23.53c-0.13,0-0.21,0-0.29,0c-3.9,0-7.8,0-11.7,0c-0.32,0-0.32,0-0.32,0.32c0,0.85,0,1.71,0,2.56
	c0,0.27,0,0.27,0.27,0.27c3.89,0,7.77,0,11.66,0c0.31,0,0.31,0,0.31,0.31c0,1.37,0,2.74,0,4.12c0,0.28,0.01,0.29,0.28,0.29
	c1.07,0,2.15,0,3.22,0c0.27,0,0.28-0.01,0.28-0.27c0-2.25,0.01-4.5,0-6.75c-0.01-0.82-0.28-1.57-0.71-2.26
	c-1.17-1.86-2.83-2.96-5.02-3.25c-0.23-0.03-0.46-0.04-0.69-0.04c-3.1,0-6.2,0-9.3,0c-0.3,0-0.3,0-0.3,0.3c0,0.87,0,1.73,0,2.6
	c0,0.24,0.01,0.25,0.25,0.25c2.78,0,5.56,0,8.35,0c1.19,0,2.26,0.35,3.2,1.09c0.15,0.12,0.28,0.24,0.42,0.37
	C9.1,23.43,9.09,23.46,9.04,23.53z"/>
<path class="st0" d="M59.19,18.17c0.67,0,1.35,0,2.02,0c0.39,0,0.44-0.04,0.55-0.41c0.2-0.63,0.61-1.09,1.12-1.48
	c0.79-0.61,1.67-1.05,2.66-1.22c0.16-0.03,0.33-0.03,0.5-0.03c0.3,0.01,0.54-0.09,0.73-0.33c0.39-0.48,0.81-0.95,1.2-1.43
	c0.19-0.23,0.17-0.34-0.09-0.49c-0.2-0.11-0.42-0.2-0.62-0.3c-0.82-0.4-1.64-0.82-2.47-1.21c-0.29-0.14-0.61-0.22-0.92-0.3
	c-0.32-0.08-0.42,0-0.52,0.32c-0.08,0.25-0.12,0.51-0.22,0.75c-0.3,0.73-0.78,1.35-1.3,1.93c-0.62,0.68-1.27,1.32-1.9,1.99
	c-0.37,0.4-0.79,0.56-1.33,0.39c-0.22-0.07-0.45-0.08-0.68-0.08c-0.41-0.01-0.74,0.17-0.91,0.54c-0.14,0.31-0.26,0.63-0.35,0.96
	c-0.07,0.25,0,0.35,0.26,0.38c0.18,0.02,0.37,0.02,0.56,0.02C60.33,18.17,59.76,18.17,59.19,18.17z"/>
<path class="st0" d="M37.37,18.18c0.37,0,0.75-0.02,1.12,0.01c0.39,0.03,0.68-0.11,0.96-0.37c0.63-0.59,1.27-1.16,1.91-1.73
	c0.12-0.11,0.2-0.24,0.16-0.41c-0.25-0.94,0.42-1.88,1.36-2.17c0.24-0.07,0.48-0.15,0.71-0.23c0.18-0.07,0.19-0.13,0.05-0.27
	c-0.02-0.02-0.04-0.05-0.07-0.06c-0.64-0.37-1.27-0.77-1.94-1.09c-0.71-0.34-1.45-0.22-2.18-0.03c-0.4,0.11-0.8,0.24-1.2,0.37
	c-0.05,0.02-0.1,0.04-0.15,0.07c-0.18,0.1-0.19,0.18-0.04,0.33c0.5,0.52,0.85,1.13,0.9,1.86c0.05,0.62-0.11,1.19-0.59,1.63
	c-0.2,0.18-0.46,0.26-0.72,0.26c-0.26,0-0.52,0-0.79,0c-0.72,0.01-1.37,0.54-1.52,1.24c-0.01,0.06-0.02,0.12-0.02,0.19
	c-0.01,0.25,0.08,0.37,0.33,0.37c0.57,0.01,1.15,0,1.72,0C37.37,18.15,37.37,18.17,37.37,18.18z"/>
<path class="st0" d="M33.51,38.53c0-0.59,0-1.18,0-1.78c0-0.22,0.01-0.44,0-0.65c-0.01-0.16,0.05-0.23,0.22-0.22
	c0.32,0.01,0.65,0.01,0.97,0c0.16,0,0.2,0.07,0.2,0.22c-0.01,0.47,0,0.95,0,1.42c0,1.48,0,2.97,0,4.45c0,0.27,0,0.27-0.27,0.27
	c-0.31,0-0.61-0.01-0.92,0c-0.19,0.01-0.27-0.07-0.33-0.25c-0.22-0.77-0.45-1.53-0.68-2.3c-0.02-0.06-0.04-0.13-0.09-0.18
	c0,0.33,0,0.67,0,1c0,0.51,0,1.01,0,1.52c0,0.16-0.06,0.21-0.21,0.21c-0.31-0.01-0.61,0-0.92,0c-0.26,0-0.26,0-0.26-0.26
	c0-1.38,0-2.77,0-4.15c0-0.56,0.01-1.12,0-1.68c0-0.19,0.07-0.26,0.25-0.26c0.31,0,0.61,0.01,0.92,0c0.17,0,0.25,0.07,0.29,0.22
	c0.24,0.75,0.48,1.5,0.72,2.24c0.02,0.06,0.04,0.13,0.07,0.19C33.48,38.54,33.49,38.53,33.51,38.53z"/>
<path class="st0" d="M25.91,38.93c0.07,0.03,0.12,0.06,0.17,0.08c0.41,0.15,0.61,0.46,0.61,0.89c0.01,0.7,0,1.41,0.01,2.11
	c0,0.17-0.06,0.23-0.23,0.23c-0.36-0.01-0.72-0.01-1.09,0c-0.17,0-0.23-0.05-0.23-0.23c0.01-0.69,0-1.37,0-2.06
	c0-0.12-0.01-0.25-0.05-0.37c-0.03-0.07-0.11-0.15-0.19-0.18c-0.17-0.06-0.24,0-0.24,0.19c0,0.79,0,1.58,0,2.38
	c0,0.26-0.01,0.26-0.26,0.27c-0.39,0-0.79-0.01-1.18,0c-0.16,0-0.22-0.06-0.22-0.22c0-1.96,0-3.93,0-5.89
	c0-0.18,0.08-0.25,0.24-0.24c0.78,0.02,1.56,0.03,2.33,0.08c0.53,0.03,0.9,0.39,1.02,0.9c0.11,0.48,0.11,0.97,0.02,1.45
	c-0.05,0.29-0.22,0.48-0.51,0.56C26.07,38.89,26,38.91,25.91,38.93z M25.15,37.68c0.01,0,0.01,0,0.02,0
	c-0.02-0.16-0.01-0.32-0.06-0.48c-0.04-0.16-0.19-0.22-0.34-0.18c-0.05,0.01-0.09,0.15-0.1,0.24c-0.01,0.29-0.01,0.58,0,0.88
	c0,0.08,0.04,0.16,0.06,0.24c0.11-0.03,0.24-0.04,0.33-0.1c0.06-0.04,0.08-0.15,0.09-0.24C25.16,37.92,25.15,37.8,25.15,37.68z"/>
<path class="st0" d="M60.5,38.93c0.07,0.03,0.12,0.06,0.17,0.08c0.39,0.15,0.6,0.45,0.6,0.86c0.01,0.72,0,1.45,0.01,2.17
	c0,0.14-0.05,0.2-0.2,0.2c-0.38-0.01-0.76-0.01-1.14,0c-0.16,0-0.2-0.07-0.2-0.21c0-0.69,0-1.38,0-2.08c0-0.12-0.01-0.25-0.05-0.37
	c-0.02-0.07-0.1-0.14-0.18-0.17c-0.18-0.07-0.25,0-0.25,0.19c0,0.79,0,1.58,0,2.38c0,0.25,0,0.26-0.26,0.26c-0.39,0-0.79,0-1.18,0
	c-0.15,0-0.21-0.05-0.21-0.21c0-1.98,0-3.95,0-5.93c0-0.15,0.07-0.22,0.21-0.22c0.8,0.02,1.61,0.03,2.41,0.09
	c0.53,0.04,0.86,0.38,0.98,0.89c0.12,0.48,0.11,0.97,0.02,1.45c-0.05,0.28-0.21,0.47-0.5,0.55C60.66,38.88,60.6,38.9,60.5,38.93z
	 M59.26,37.69C59.26,37.69,59.26,37.69,59.26,37.69c0,0.18-0.01,0.36,0,0.54c0,0.05,0.05,0.14,0.08,0.14c0.14,0.01,0.33,0,0.34-0.15
	c0.03-0.34,0.02-0.69,0.01-1.03c0-0.04-0.05-0.1-0.09-0.11c-0.09-0.03-0.19-0.06-0.28-0.04c-0.03,0-0.06,0.13-0.06,0.21
	C59.26,37.39,59.26,37.54,59.26,37.69z"/>
<path class="st0" d="M52.45,39.06c0-0.62-0.02-1.23,0.01-1.85c0.02-0.52,0.29-0.92,0.74-1.17c0.71-0.39,1.45-0.4,2.17-0.04
	c0.57,0.28,0.82,0.78,0.83,1.4c0.02,0.81,0.03,1.62,0.03,2.43c0,0.33-0.01,0.66-0.04,0.99c-0.05,0.72-0.45,1.23-1.15,1.43
	c-0.7,0.2-1.4,0.17-2.02-0.28c-0.34-0.25-0.53-0.61-0.57-1.03c-0.03-0.28-0.03-0.57-0.04-0.86c-0.01-0.34,0-0.69,0-1.03
	C52.42,39.06,52.43,39.06,52.45,39.06z M54.54,39.06C54.54,39.06,54.54,39.06,54.54,39.06c0-0.59,0-1.18,0-1.78
	c0-0.09,0.01-0.18-0.03-0.26c-0.04-0.07-0.12-0.16-0.19-0.16c-0.07,0-0.17,0.07-0.21,0.14c-0.05,0.1-0.05,0.22-0.05,0.33
	c0,1.15,0,2.29,0,3.44c0,0.11,0,0.22,0.04,0.31c0.03,0.07,0.12,0.16,0.18,0.16c0.08,0,0.18-0.07,0.22-0.14
	c0.04-0.07,0.04-0.18,0.04-0.27C54.55,40.24,54.54,39.65,54.54,39.06z"/>
<path class="st0" d="M43.72,39.96c0.13,0,0.26,0,0.39,0c0.37,0,0.37,0,0.37,0.36c0,0.22,0.02,0.45,0.03,0.67
	c0.01,0.15,0.06,0.27,0.24,0.28c0.17,0.01,0.3-0.07,0.31-0.26c0.01-0.26,0-0.52-0.03-0.78c-0.03-0.22-0.23-0.32-0.39-0.43
	c-0.34-0.25-0.69-0.49-1.05-0.72c-0.45-0.3-0.65-0.74-0.68-1.25c-0.02-0.31,0-0.62,0.04-0.93c0.06-0.46,0.33-0.78,0.76-0.95
	c0.72-0.28,1.44-0.26,2.14,0.06c0.36,0.16,0.58,0.44,0.62,0.83c0.03,0.27,0.04,0.55,0.06,0.82c0.01,0.13-0.06,0.17-0.18,0.17
	c-0.39,0-0.79,0-1.18,0c-0.13,0-0.18-0.05-0.18-0.18c0-0.2,0-0.4-0.04-0.59c-0.01-0.07-0.12-0.18-0.19-0.18
	c-0.08,0-0.21,0.07-0.25,0.14c-0.13,0.24-0.09,0.82,0.24,1.02c0.41,0.24,0.79,0.52,1.18,0.79c0.41,0.28,0.63,0.68,0.68,1.17
	c0.04,0.42,0.06,0.83-0.01,1.25c-0.06,0.39-0.28,0.67-0.61,0.84c-0.71,0.36-1.44,0.37-2.17,0.08c-0.5-0.2-0.79-0.58-0.84-1.12
	c-0.03-0.3-0.03-0.61-0.05-0.91c-0.01-0.13,0.05-0.18,0.18-0.18C43.32,39.96,43.52,39.96,43.72,39.96z"/>
<path class="st0" d="M21.75,37.87c0,0.22,0,0.45,0,0.67c-0.01,0.67-0.36,1.04-1.02,1.11c-0.21,0.02-0.42,0.04-0.63,0.03
	c-0.18,0-0.22,0.07-0.22,0.23c0.01,0.68,0,1.36,0,2.04c0,0.26-0.01,0.28-0.27,0.28c-0.38,0-0.76,0-1.14,0
	c-0.25,0-0.27-0.02-0.27-0.27c0-1.87,0-3.74,0-5.61c0-0.1,0-0.2,0-0.3c0-0.12,0.05-0.19,0.18-0.18c0.77,0.02,1.53,0.01,2.3,0.08
	c0.72,0.06,1.06,0.5,1.08,1.22C21.76,37.41,21.75,37.64,21.75,37.87C21.75,37.87,21.75,37.87,21.75,37.87z M19.88,37.77
	c0,0.19-0.01,0.39,0,0.58c0.01,0.08,0.08,0.22,0.1,0.21c0.11-0.02,0.31-0.07,0.31-0.12c0.03-0.43,0.03-0.86,0-1.29
	c0-0.05-0.21-0.09-0.33-0.14c-0.03,0.08-0.08,0.16-0.09,0.24C19.87,37.42,19.88,37.59,19.88,37.77z"/>
<path class="st0" d="M62.71,39.05c0-0.97,0-1.93,0-2.9c0-0.25,0.02-0.27,0.26-0.27c0.75,0,1.5,0,2.25,0c0.24,0,0.26,0.02,0.26,0.25
	c0,0.28,0,0.56,0,0.84c0,0.15-0.05,0.22-0.21,0.21c-0.24-0.01-0.49,0-0.73,0c-0.13,0-0.18,0.05-0.18,0.18c0,0.27,0,0.54,0,0.8
	c0,0.14,0.06,0.19,0.19,0.18c0.22-0.01,0.45,0,0.67,0c0.13,0,0.18,0.05,0.18,0.18c0,0.29,0,0.59,0,0.88c0,0.13-0.05,0.18-0.18,0.18
	c-0.22,0-0.44,0.01-0.65,0c-0.15-0.01-0.22,0.04-0.21,0.2c0.01,0.32,0.01,0.65,0,0.97c0,0.15,0.06,0.21,0.21,0.21
	c0.27-0.01,0.54,0.01,0.8,0c0.17-0.01,0.22,0.06,0.22,0.22c-0.01,0.28-0.01,0.56,0,0.84c0,0.15-0.05,0.22-0.21,0.22
	c-0.82,0-1.65,0-2.47,0c-0.19,0-0.21-0.1-0.21-0.25C62.71,41.01,62.71,40.03,62.71,39.05z"/>
<path class="st0" d="M37.03,39.7c0-0.76,0-1.52,0-2.28c0-0.18-0.06-0.25-0.24-0.24c-0.18,0.01-0.36,0-0.54,0
	c-0.13,0-0.2-0.05-0.2-0.19c0-0.31,0-0.62,0-0.94c0-0.14,0.07-0.19,0.2-0.18c1.08,0,2.16,0,3.24,0c0.15,0,0.2,0.07,0.2,0.21
	c0,0.3,0,0.6,0,0.9c0,0.14-0.06,0.21-0.2,0.2c-0.18,0-0.36,0.01-0.54,0c-0.18-0.01-0.24,0.06-0.24,0.24c0.01,1.16,0,2.32,0,3.48
	c0,0.36,0,0.71,0,1.07c0,0.26-0.01,0.27-0.28,0.27c-0.37,0-0.75,0-1.12,0c-0.26,0-0.28-0.01-0.28-0.27
	C37.03,41.21,37.03,40.46,37.03,39.7z"/>
<path class="st0" d="M50.32,39.71c0,0.76,0,1.52,0,2.28c0,0.23-0.01,0.24-0.24,0.24c-0.39,0-0.77,0-1.16,0
	c-0.24,0-0.25-0.01-0.25-0.26c0-1.5,0-2.99,0-4.49c0-0.3,0-0.3-0.31-0.3c-0.16,0-0.32,0-0.49,0c-0.11,0-0.17-0.04-0.17-0.16
	c0-0.32,0-0.65,0-0.97c0-0.12,0.05-0.17,0.17-0.17c1.07,0,2.13,0,3.2,0c0.16,0,0.24,0.06,0.23,0.24c-0.01,0.29-0.01,0.59,0,0.88
	c0,0.14-0.05,0.19-0.19,0.19c-0.19-0.01-0.37,0.01-0.56,0c-0.17-0.01-0.23,0.05-0.23,0.23C50.32,38.18,50.32,38.94,50.32,39.71z"/>
<path class="st0" d="M28.12,39.06c0-0.95,0-1.91,0-2.86c0-0.32,0-0.32,0.33-0.32c0.35,0,0.7,0,1.05,0c0.31,0,0.31,0,0.31,0.32
	c-0.01,0.52-0.03,1.05-0.03,1.57c0,1.4,0,2.8,0,4.21c0,0.26-0.01,0.26-0.26,0.26c-0.37,0-0.74,0-1.1,0c-0.28,0-0.29-0.01-0.29-0.28
	C28.12,40.99,28.12,40.03,28.12,39.06z"/>
        </svg>
    `;
};

function loadClients() {
    const clients = getClients();
    const select = document.getElementById("client");
    
    if (select) {
        select.innerHTML = '<option value="">اختر العميل</option>';
        clients.forEach(client => {
            const option = document.createElement("option");
            option.value = client.id;
            option.textContent = client.name + " - " + client.phone;
            select.appendChild(option);
        });
    }
}

function loadClientsTables() {
    const clients = getClients();
    const orders = getOrders();
    
    const regularClientsTbody = document.querySelector("#regularClientsTable tbody");
    const allClientsTbody = document.querySelector("#allClientsTable tbody");
    
    if (regularClientsTbody) regularClientsTbody.innerHTML = "";
    if (allClientsTbody) allClientsTbody.innerHTML = "";
    
    clients.forEach(client => {
        const clientOrders = orders.filter(o => o.clientId == client.id);
        const totalOrdersValue = clientOrders.reduce((sum, order) => {
            return sum + order.total;
        }, 0);
        
        const row = `
            <tr>
                <td>${client.name}</td>
                <td>${client.phone}</td>
                <td>${client.isRegular ? formatCurrency(client.balance || 0) : 'غير دائم'}</td>
                <td>${formatCurrency(totalOrdersValue)}</td>
                <td>
                    <button class="edit-client" data-id="${client.id}">تعديل</button>
                    <button class="show-orders" data-id="${client.id}">عرض الفواتير</button>
                    <button class="delete-client" data-id="${client.id}" style="background-color: #dc3545; color: white;">حذف</button>
                </td>
            </tr>
        `;
        
        if (client.isRegular && regularClientsTbody) {
            regularClientsTbody.innerHTML += row;
        }
        if (allClientsTbody) {
            allClientsTbody.innerHTML += row;
        }
    });
}

function setupEventListeners() {
    // زر إضافة عميل جديد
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
            loadClientsTables();
            alert("تم حفظ العميل بنجاح");
        } else {
            alert("حدث خطأ أثناء حفظ العميل");
        }
    });

    // أحداث التعديل وعرض الفواتير
    document.addEventListener("click", function(e) {
        if (e.target.classList.contains("edit-client")) {
            const clientId = e.target.getAttribute("data-id");
            editClient(clientId);
        }
        
        if (e.target.classList.contains("show-orders")) {
            const clientId = e.target.getAttribute("data-id");
            showClientOrders(clientId);
        }
        
        if (e.target.classList.contains("delete-client")) {
            const clientId = e.target.getAttribute("data-id");
            deleteClient(clientId);
        }
    });
}

function editClient(clientId) {
    const clients = getClients();
    const client = clients.find(c => c.id == clientId);
    
    if (!client) {
        alert("العميل غير موجود");
        return;
    }
    
    const newName = prompt("اسم العميل الجديد:", client.name);
    if (!newName) return;
    
    const newPhone = prompt("رقم الهاتف الجديد:", client.phone);
    if (!newPhone) return;
    
    const newIsRegular = confirm("هل العميل دائم؟");
    let newBalance = parseFloat(client.balance) || 0; // تأكد أن الرصيد رقم
    
    if (newIsRegular) {
        const balanceChange = prompt(`رصيد الحساب الحالي: ${formatCurrency(newBalance)}\nأدخل التغيير (استخدم - للخصم):`, "0");
        if (balanceChange !== null) {
            const change = parseFloat(balanceChange) || 0;
            newBalance = newBalance + change;
        }
    } else {
        newBalance = 0; // إذا أصبح غير دائم، نضع الرصيد صفر
    }
    
    client.name = newName;
    client.phone = newPhone;
    client.isRegular = newIsRegular;
    client.balance = newBalance;
    
    localStorage.setItem("printShopClients", JSON.stringify(clients));
    loadClientsTables();
    alert("تم تحديث بيانات العميل بنجاح");
}

function showClientOrders(clientId) {
    const orders = getOrders().filter(order => order.clientId == clientId);
    const client = getClients().find(c => c.id == clientId);
    
    if (orders.length === 0) {
        alert("لا توجد فواتير لهذا العميل");
        return;
    }
    
    const logoSVG = getLogoSVG();
    
    const ordersList = orders.map(order => {
        const orderDate = formatDateForDisplay(order.date);
        const orderTotal = order.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
        const orderPaid = order.paid || 0;
        const orderRemaining = orderTotal - orderPaid;
        
        return `
            <div class="invoice" style="margin-bottom: 30px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: white;">
                <div class="invoice-header" style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #D6B54F;">
                    <div style="flex: 1;">
                        <h2 style="color: #2c3e50; margin: 0 0 10px 0;">فاتورة #${order.id}</h2>
                        <p style="color: #555; font-size: 16px; margin: 5px 0;">التاريخ: ${orderDate}</p>
                        <p style="color: #555; font-size: 16px; margin: 5px 0; font-weight: bold;">العميل: ${order.clientName}</p>
                    </div>
                    <div style="text-align: center; margin-left: 20px;">
                        ${logoSVG}
                        <p style="color: #007bff; font-size: 14px; margin: 5px 0 0 0; font-weight: bold;">01121402197</p>
                    </div>
                </div>
                
                <div class="invoice-details">
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                        <thead>
                            <tr>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">النوع</th>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">التفاصيل</th>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">الكمية</th>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">السعر</th>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">التصميم</th>
                                <th style="border: 1px solid #ddd; padding: 12px; background-color: #2c3e50; color: white; text-align: center;">الإجمالي</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items.map(item => {
                                let details = '';
                                let typeName = item.type;
                                
                                if (item.type === "DTF") {
                                    details = `الماكينة: ${item.machine} | الطول: ${item.rollLength} م`;
                                } else if (item.type === "فنيل" || item.type === "بانر") {
                                    details = `المقاس: ${item.width} × ${item.height} م | المساحة: ${item.area} م²`;
                                } else if (item.type === "خشب ليزر" || item.type === "اكريليك ليزر") {
                                    details = `النوع: ${item.laserType} | السمك: ${item.materialThickness} مم`;
                                } else if (item.type.includes("ورقيات")) {
                                    details = `النوع: ${item.paperType} | المقاس: ${item.paperSize}`;
                                } else if (item.customType) {
                                    typeName = item.customType;
                                    details = `الماكينة: ${item.machine || 'غير محدد'} | القطع: ${item.quantity}`;
                                }
                                
                                return `
                                    <tr style="background-color: ${order.items.indexOf(item) % 2 === 0 ? '#f9f9f9' : 'white'};">
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${typeName}</td>
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${details}</td>
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${item.quantity || 0}</td>
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${item.price || 0} (${item.priceType === 'piece' ? 'للقطعة' : 'للكمية'})</td>
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${item.design || 0}</td>
                                        <td style="border: 1px solid #ddd; padding: 10px; text-align: center; font-weight: bold; color: #2c3e50;">${item.totalPrice || 0}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="invoice-summary" style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding: 8px; background: white; border-radius: 4px;">
                        <strong style="color: #2c3e50;">إجمالي الفاتورة:</strong>
                        <span style="font-weight: bold; color: #D6B54F;">${formatCurrency(orderTotal)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding: 8px; background: white; border-radius: 4px;">
                        <strong style="color: #2c3e50;">المدفوع:</strong>
                        <span style="font-weight: bold; color: #28a745;">${formatCurrency(orderPaid)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding: 8px; background: white; border-radius: 4px;">
                        <strong style="color: #2c3e50;">المتبقي:</strong>
                        <span style="font-weight: bold; color: ${orderRemaining > 0 ? '#dc3545' : '#28a745'};">${formatCurrency(orderRemaining)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 8px; background: white; border-radius: 4px;">
                        <strong style="color: #2c3e50;">الحالة:</strong>
                        <span style="font-weight: bold; color: ${order.status === 'مكتمل' ? '#28a745' : '#ffc107'};">${order.status || "قيد التنفيذ"}</span>
                    </div>
                </div>
                
                <div class="invoice-actions no-print" style="margin-top: 20px; text-align: center;">
                    <button class="print-btn" style="padding: 10px 20px; background: linear-gradient(135deg, #D6B54F, #EFD872); color: #2c3e50; border: none; border-radius: 6px; cursor: pointer; margin: 0 5px; font-weight: bold;">
                        <i class="fas fa-print"></i> طباعة
                    </button>
                    <button class="download-btn" style="padding: 10px 20px; background: linear-gradient(135deg, #2196F3, #21CBF3); color: white; border: none; border-radius: 6px; cursor: pointer; margin: 0 5px; font-weight: bold;">
                        <i class="fas fa-download"></i> تحميل PNG
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    const html = `
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <title>فواتير العميل ${client?.name || 'غير معروف'}</title>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
            <style>
                body { 
                    font-family: 'Tajawal', Arial, sans-serif; 
                    padding: 20px; 
                    background-color: #f8f9fa;
                    margin: 0;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background-color: white;
                    padding: 30px;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                }
                .client-info {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 2px solid #007bff;
                }
                .client-info h1 {
                    color: #2c3e50;
                    margin-bottom: 10px;
                    font-size: 28px;
                }
                .client-info p {
                    color: #555;
                    margin: 5px 0;
                    font-size: 16px;
                }
                .no-print {
                    display: block;
                }
                @media print {
                    .no-print {
                        display: none !important;
                    }
                    body {
                        padding: 0;
                        background-color: white;
                    }
                    .container {
                        box-shadow: none;
                        padding: 15px;
                        margin: 0;
                    }
                    .invoice {
                        margin-bottom: 15px !important;
                        padding: 15px !important;
                        box-shadow: none !important;
                        border: 1px solid #ddd !important;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="client-info">
                <div style="margin-right: 100px;">${logoSVG}</div>
                    <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
                        <!-- وضع اللوجو في اليمين -->
                        
                        <div>
                            <h1 style="margin: 0; color: #2c3e50;">فواتير العميل</h1>
                            <h2 style="margin: 5px 0; color: #2c3e50;">${client?.name || 'غير معروف'}</h2>
                        </div>
                    </div>
                    <p style="font-size: 18px;"><strong>رقم الهاتف:</strong> ${client?.phone || 'لا يوجد'}</p>
                    <p style="font-size: 18px;"><strong>رصيد الحساب:</strong> ${client?.isRegular ? formatCurrency(client.balance || 0) : 'غير دائم'}</p>
                </div>
                
                ${ordersList}
                
                <div style="text-align: center; margin-top: 30px;" class="no-print">
                    <button onclick="window.close()" style="padding: 12px 25px; background: linear-gradient(135deg, #dc3545, #c82333); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">
                        <i class="fas fa-times"></i> إغلاق النافذة
                    </button>
                </div>
            </div>
            
            <script>
                // تعريف الدوال في النافذة المنبثقة
                function printInvoice(element) {
                    const originalContents = document.body.innerHTML;
                    const printContents = element.outerHTML;
                    
                    document.body.innerHTML = printContents;
                    window.print();
                    document.body.innerHTML = originalContents;
                    window.location.reload();
                }
                
                function downloadInvoiceAsPNG(element, clientName, orderDate) {
                    // إخفاء الأزرار مؤقتاً
                    const buttons = element.querySelector('.invoice-actions');
                    const originalDisplay = buttons.style.display;
                    buttons.style.display = 'none';
                    
                    html2canvas(element, {
                        scale: 2,
                        useCORS: true,
                        allowTaint: false,
                        backgroundColor: '#ffffff',
                        logging: false
                    }).then(canvas => {
                        // استعادة الأزرار
                        buttons.style.display = originalDisplay;
                        
                        const imgData = canvas.toDataURL('image/png');
                        const link = document.createElement('a');
                        
                        // إنشاء اسم ملف
                        const fileName = 'فاتورة-' + clientName + '-' + orderDate.replace(/\\//g, '-') + '.png';
                        
                        link.href = imgData;
                        link.download = fileName;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    }).catch(error => {
                        // استعادة الأزرار في حالة الخطأ
                        buttons.style.display = originalDisplay;
                        console.error('Error generating PNG:', error);
                        alert('حدث خطأ أثناء إنشاء الصورة');
                    });
                }
                
                // إضافة الأحداث بعد تحميل الصفحة
                document.addEventListener('DOMContentLoaded', function() {
                    // أحداث الطباعة
                    document.querySelectorAll('.print-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const invoiceElement = this.closest('.invoice');
                            printInvoice(invoiceElement);
                        });
                    });
                    
                    // أحداث التحميل
                    document.querySelectorAll('.download-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const invoiceElement = this.closest('.invoice');
                            const clientName = '${client?.name || 'عميل'}';
                            const orderDateElement = invoiceElement.querySelector('.invoice-header p');
                            const orderDate = orderDateElement ? orderDateElement.textContent.replace('التاريخ: ', '') : '${formatDateForDisplay(new Date().toISOString().split('T')[0])}';
                            downloadInvoiceAsPNG(invoiceElement, clientName, orderDate);
                        });
                    });
                });
            </script>
        </body>
        </html>
    `;
    
    const win = window.open("", `فواتير العميل ${clientId}`, "width=1200,height=800");
    win.document.write(html);
    win.document.close();
}

// إضافة في نهاية ملف clients.js
function deleteClient(clientId) {
    if (!confirm("هل أنت متأكد من حذف هذا العميل؟ سيتم حذف جميع بياناته.")) {
        return;
    }
    
    const clients = getClients();
    const orders = getOrders();
    
    // التحقق من وجود فواتير للعميل
    const clientOrders = orders.filter(order => order.clientId == clientId);
    if (clientOrders.length > 0) {
        if (!confirm("هذا العميل لديه فواتير. هل تريد حذف العميل وفواتيره؟")) {
            return;
        }
        
        // حذف فواتير العميل
        const updatedOrders = orders.filter(order => order.clientId != clientId);
        localStorage.setItem("printShopOrders", JSON.stringify(updatedOrders));
    }
    
    // حذف العميل
    const updatedClients = clients.filter(client => client.id != clientId);
    localStorage.setItem("printShopClients", JSON.stringify(updatedClients));
    
    // إعادة تحميل الجداول
    loadClientsTables();
    loadClients();
    
    alert("تم حذف العميل بنجاح");
}

// الدوال المساعدة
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

function getOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem("printShopOrders")) || [];
        // تحويل التواريخ إلى تنسيق مقروء
        return orders.map(order => ({
            ...order,
            date: order.date || new Date().toISOString().split('T')[0]
        }));
    } catch (e) {
        console.error("Error loading orders:", e);
        return [];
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

// إضافة زر لاستخراج فاتورة اليوم
function addDailyInvoiceButton() {
    const sectionHeader = document.querySelector('.section-header');
    const dailyInvoiceBtn = document.createElement('button');
    dailyInvoiceBtn.className = 'btn-primary';
    dailyInvoiceBtn.innerHTML = '<i class="fas fa-file-invoice"></i> فاتورة اليوم';
    dailyInvoiceBtn.style.marginLeft = '10px';
    dailyInvoiceBtn.addEventListener('click', generateDailyInvoice);
    
    sectionHeader.appendChild(dailyInvoiceBtn);
}

function generateDailyInvoice() {
    const today = new Date().toISOString().split('T')[0];
    const orders = getOrders().filter(order => order.date === today);
    
    if (orders.length === 0) {
        alert('لا توجد طلبات لهذا اليوم');
        return;
    }
    
    // إنشاء فاتورة شاملة لجميع طلبات اليوم
    const invoiceHTML = createDailyInvoiceHTML(orders, today);
    openInvoiceWindow(invoiceHTML, `فاتورة-اليوم-${today}`);
}
/**
 * نظام إدارة تقرير العقارات والحماية الشكليّة
 * تم تطبيق أفضل ممارسات التحكم بالحالة وإلغاء القفل السلس.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // Configuration & Security Setup
    // ==========================================
    // يمكنك تغيير كلمة المرور من هنا:
    const CORRECT_PASSWORD = "123456"; 
    const AUTH_SESSION_KEY = "estate_report_auth_token";

    // DOM Elements
    const lockScreen = document.getElementById('lockScreen');
    const passwordInput = document.getElementById('passwordInput');
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const toggleEyeIcon = document.getElementById('toggleEyeIcon');
    const logoutBtn = document.getElementById('logoutBtn');

    // Track Chart Instances to avoid memory leaks or duplicate renders
    let chartsInitialized = false;

    // ==========================================
    // Auth & Lock Screen Logic
    // ==========================================

    // التحقق من حالة الجلسة عند التحميل
    checkAuthSession();

    function checkAuthSession() {
        const isAuthenticated = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (isAuthenticated === "true") {
            unlockDashboard(false); // فتح بدون أنيميشن بطيء
        } else {
            lockDashboard();
        }
    }

    // إرسال نموذج التحقق
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        validatePassword();
    });

    function validatePassword() {
        const inputVal = passwordInput.value.trim();

        if (inputVal === CORRECT_PASSWORD) {
            errorMessage.textContent = '';
            sessionStorage.setItem(AUTH_SESSION_KEY, "true");
            unlockDashboard(true);
        } else {
            showError('كلمة المرور غير صحيحة، يرجى المحاولة مرة أخرى.');
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    function showError(msg) {
        errorMessage.textContent = msg;
        const lockCard = document.querySelector('.lock-card');
        lockCard.style.animation = 'none';
        lockCard.offsetHeight; // Reflow
        lockCard.style.animation = 'shake 0.4s cubic-bezier(.36,.07,.19,.97) both';
    }

    function unlockDashboard(animate = true) {
        document.body.classList.remove('locked-body');
        
        if (animate) {
            lockScreen.classList.add('hidden');
        } else {
            lockScreen.style.display = 'none';
        }

        // تهيئة الرسومات البيانية فقط بعد فتح الشاشة لضمان أبعاد Canvas الصحيحة
        if (!chartsInitialized) {
            initCharts();
            chartsInitialized = true;
        }
    }

    function lockDashboard() {
        document.body.classList.add('locked-body');
        lockScreen.style.display = 'flex';
        lockScreen.classList.remove('hidden');
        sessionStorage.removeItem(AUTH_SESSION_KEY);
        passwordInput.value = '';
        errorMessage.textContent = '';
        setTimeout(() => passwordInput.focus(), 100);
    }

    // إظهار / إخفاء كلمة المرور
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        if (type === 'text') {
            toggleEyeIcon.classList.remove('fa-eye');
            toggleEyeIcon.classList.add('fa-eye-slash');
        } else {
            toggleEyeIcon.classList.remove('fa-eye-slash');
            toggleEyeIcon.classList.add('fa-eye');
        }
    });

    // تسجيل الخروج / إعادة القفل
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            lockDashboard();
        });
    }

    // ==========================================
    // Chart.js Rendering Function
    // ==========================================
    function initCharts() {
        const cities = ['جدة', 'مكة', 'الطائف', 'جيزان'];
        const cityColors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

        // 1. Doughnut Chart - Area Distribution
        const areaCtx = document.getElementById('areaDoughnutChart').getContext('2d');
        new Chart(areaCtx, {
            type: 'doughnut',
            data: {
                labels: cities,
                datasets: [{
                    data: [41.6, 25.9, 16.3, 4.8],
                    backgroundColor: cityColors,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });

        // 2. Bar Chart - Deeds Count
        const deedsCtx = document.getElementById('deedsBarChart').getContext('2d');
        new Chart(deedsCtx, {
            type: 'bar',
            data: {
                labels: cities,
                datasets: [{
                    label: 'عدد الصكوك',
                    data: [11250, 6450, 4125, 1537],
                    backgroundColor: cityColors,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });

        // 3. Line Chart - Success Rate
        const successCtx = document.getElementById('successLineChart').getContext('2d');
        new Chart(successCtx, {
            type: 'line',
            data: {
                labels: cities,
                datasets: [{
                    label: 'نسبة النجاح %',
                    data: [82.4, 79.1, 76.8, 74.3],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.3,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { min: 50, max: 100 }
                }
            }
        });
    }
});
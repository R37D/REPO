document.addEventListener('DOMContentLoaded', () => {
    
    // Data Constants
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

});
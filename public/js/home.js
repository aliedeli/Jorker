

   const ctx = document.getElementById('salesChart').getContext('2d');
    document.addEventListener('DOMContentLoaded', function() {
   
    const salesChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر'],
        datasets: [{
          label: 'المبيعات (ر.س)',
          data: [12000, 15000, 18000, 22000, 26000, 31000, 29000, 34000, 38000, 42000],
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          borderColor: 'rgba(30, 58, 138, 1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: '#1e3a8a' }
          },
          x: {
            ticks: { color: '#1e3a8a' }
          }
        },
        plugins: {
          legend: {
            labels: { color: '#1e3a8a' }
          }
        }
      }
    });
});

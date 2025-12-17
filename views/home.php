<?php


Session()->start();


  if(Session()->UserID ) 
  {
    Session()->out();
    
  }else{
   header('Location: /login');
  }
 
?>

       <div class="header">
      <h1>لوحة التحكم</h1>
      <span>مرحبًا، المدير 👋</span>
    </div>

    <div class="cards">
      <div class="card">
        <h3>إجمالي الطلبات</h3>
        <p>245</p>
      </div>

      <div class="card">
        <h3>العملاء الجدد</h3>
        <p>58</p>
      </div>

      <div class="card">
        <h3>المبيعات الشهرية</h3>
        <p>32,000 ر.س</p>
      </div>

      <div class="card">
        <h3>عدد المنتجات</h3>
        <p data-data="product">620</p>
      </div>
    </div>

    <!-- الرسم البياني -->
    <div class="chart-container">
      <h2 style="color: var(--primary-color); text-align:center;">المبيعات خلال الأشهر</h2>
      <canvas id="salesChart"></canvas>
    </div>
  </div>
 <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script>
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
  </script>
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
        <p id="order">245</p>
      </div>

      <div class="card">
        <h3>العملاء الجدد</h3>
        <p id="cust"> 58</p>
      </div>

      <div class="card">
        <h3>المبيعات الشهرية</h3>
        <p id="total">32,000 ر.س</p>
      </div>

      <div class="card">
        <h3>عدد المنتجات</h3>
        <p id="count">620</p>
      </div>
    </div>

    <!-- الرسم البياني -->
    <div class="chart-container">
      <h2 style="color: var(--primary-color); text-align:center;">المبيعات خلال الأشهر</h2>
      <canvas id="salesChart"></canvas>
    </div>
  </div>

 <script type="module" src="js/home.js"></script>


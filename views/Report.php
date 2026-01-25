

  <div class=" Report-page">
    <h1>📊 صفحة التقارير</h1>

    <!-- الفلاتر -->
    <div class="filters">
      <div>
        <label>من تاريخ</label>
        <input type="date" name="startDate" id="startDate" />
      </div>
      <div>
        <label>إلى تاريخ</label>
        <input type="date" name="endDate" id="endDate" />
      </div>
      <div>
        <label>نوع التقرير</label>
        <select name="reportType" id="reportType">
          <option value="Order">المبيعات</option>
          <option value="Stock">المخزون</option>
          <option value="Customer">العملاء</option>
          <option value="Supplier">الموردين</option>
        </select>
      </div>
      <button id="filterBtn">عرض التقرير</button>
    </div>

    <!-- ملخص -->
    <div class="cards">
      <div class="card">
        <h3>إجمالي المبيعات</h3>
        <p id="totalOrders">45,200 ر.س</p>
      </div>
      <div class="card">
        <h3>عدد الطلبات</h3>
        <p id="totalOrdersCount">312</p>
      </div>
      <div class="card">
        <h3>أكثر منتج مبيعًا</h3>
        <p id="BestSellingProduct">منتج A</p>
      </div>
      <div class="card">
        <h3>حالة المخزون</h3>
        <p>مستقر</p>
      </div>
    </div>

    <!-- الرسم البياني -->
    <div class="chart-box">
      <h3 style="text-align:center;color:var(--primary)">تقرير المبيعات الشهري</h3>
      <canvas id="reportChart" height="120"></canvas>
    </div>

    <!-- جدول التقرير -->
    <table>
      <thead>
        <tr>
          <th>التاريخ</th>
          <th>الطلب</th>
          <th>العميل</th>
          <th>القيمة</th>
          <th>الحالة</th>
        </tr>
      </thead>
      <tbody id="Reporttbody">
        <tr>
          <td>2026-01-01</td>
          <td>#1025</td>
          <td>أحمد</td>
          <td>1,250 ر.س</td>
          <td><span class="status-active">مكتمل</span></td>
        </tr>
        <tr>
          <td>2026-01-02</td>
          <td>#1026</td>
          <td>سارة</td>
          <td>820 ر.س</td>
          <td><span class="status-inactive">ملغي</span></td>
        </tr>
      </tbody>
    </table>
  </div>

 <script type="module" src="js/Report.js"></script>



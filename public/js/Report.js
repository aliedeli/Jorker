import {FormSendData , message ,paginationView as View,primaryID ,maskFunction } from './main.js'
import * as chartModule from './chart.js';



const starDate = document.getElementById('startDate');
const endDate = document.getElementById('endDate');
const reportType = document.getElementById('reportType');
const filterBtn = document.getElementById('filterBtn');
const tbody=document.getElementById('Reporttbody');
const ctx = document.getElementById('reportChart').getContext('2d');
const totalOrders=document.getElementById('totalOrders');
const totalOrdersCount=document.getElementById('totalOrdersCount');
const BestSellingProduct=document.getElementById('BestSellingProduct');

const report={
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    reportType: reportType.value
}
main(report);
starDate.addEventListener('change', (e) => {
    report.startDate = e.target.value;
});
endDate.addEventListener('change', (e) => {
    report.endDate = e.target.value;
});
reportType.addEventListener('change', (e) => {
    report.reportType = e.target.value;
});

filterBtn.addEventListener('click',  () => {
  
  main(report);


});
FormSendData('report','monthlySalesReports',[report]).then(data => {
  
    let home = new Home(data);
    home.ReportSalesChart();
});







function main(data){
  FormSendData('report','OrderReport',[data]).then(data => {
        tbody.innerHTML='';
        data.forEach(item => {
            let report= new ReportChart(item);
            report.innerHTML();
        });
   });
FormSendData('report','totalOrders',[data]).then(data => {

    totalOrders.innerHTML=`${data != null ? data : 0} ج.م`;
});
FormSendData('report','totalOrdersCount',[data]).then(data => {
    totalOrdersCount.innerHTML=`${data}`;
});
FormSendData('report','BestSellingProduct',[data]).then(data => {

    BestSellingProduct.innerHTML=`${data}`;
});
    FormSendData('report','OrderReport',[data]).then(data => {
        tbody.innerHTML='';
        data.forEach(item => {
            let report= new ReportChart(item);
            report.innerHTML();
        });   
    })

}












class ReportChart{
  constructor(data){

    this.OrderDate = data.OrderDate;
    this.OrderID = data.OrderID;
    this.CustomerID = data.CustomerID;
    this.CustomerName = data.CustomerName;
    this.TotalAmount = data.TotalAmount;
    this.Status = data.Status;

  }
  innerHTML(){
    let tr=document.createElement('tr');
    tr.innerHTML=`
        <td>${this.OrderDate}</td>
          <td>${this.OrderID}</td>
          <td>${this.CustomerName}</td>
          <td>${this.TotalAmount  } ج.م</td>
          <td><span class="${this.Status === 'مكتمل' ? 'status-active' : 'status-inactive'}">${this.Status}</span></td>
    `;
  tbody.appendChild(tr);

  }
}
class Home
{

    constructor(data) {
        this.months = data.months;
        this.sales = data.sales;
        this.Report;
    }
    ReportSalesChart()
    {
        this.Report = new Chart(ctx,{
            type: 'bar',
      data: {
        labels: this.months,
        datasets: [{
          label: 'المبيعات (ر.س)',
          data: this.sales,
          backgroundColor: 'rgba(38, 113, 235, 0.2)',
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
            ticks: { color: '#122e7aff' }
          },
          x: {
            ticks: { color: '#4c619bff' }
          }
        },
        plugins: {
          legend: {
            labels: { color: '#2badc4ff' }
          }
        }
      }
        });
        

    }
}


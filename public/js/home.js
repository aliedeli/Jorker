import {FormSendData , message ,paginationView as View } from './main.js'
import * as chartModule from './chart.js';
 const ctx = document.getElementById('salesChart').getContext('2d');
let order = document.getElementById("order")
let cust = document.getElementById("cust")
let total = document.getElementById("total")
let count = document.getElementById("count")

main()

function main( ) {
   

FormSendData('orders','count').then(data => {
 
    order.innerText = data[0].totalOrders == null ? "0" : data[0].totalOrders;

})

FormSendData('cust','count').then(data => {
 
    cust.innerText = data[0].totalCustomers == null ? "0" : data[0].totalCustomers;

})
FormSendData('orders','countMonthlySales').then(data => {
 

    total.innerText = data[0].monthlySales === null ? "0 ج.م" : data[0].monthlySales + " ج.م";
})
FormSendData('items','count').then(data => {

    count.innerText = data[0].totalProducts;
})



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

FormSendData('report','monthlySalesReports').then(data => {
  
    let home = new Home(data);
    home.ReportSalesChart();
});
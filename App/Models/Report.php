<?php

namespace App\Models;
use Sectheater\Support\Arr;
 Session()->start();
class Report extends Models
{
    protected $tables =[];
    public $startDate;
    public $endDate;
    public $reportType;
    
   
    public function __construct()
    {
        parent::__construct();
        $this->tables = [
            'Order' => 'Orders',
            'Users' => 'Users',
            'Products' => 'Products',
        ];
        $this->startDate = filter_input(INPUT_POST, 'startDate', FILTER_SANITIZE_STRING);
        $this->endDate = filter_input(INPUT_POST, 'endDate', FILTER_SANITIZE_STRING);
        $this->reportType = filter_input(INPUT_POST, 'reportType', FILTER_SANITIZE_STRING);

    }
  //  public function getSalesReport()
//     {
//         $sql = "SELECT o.id, o.date, u.name AS customer_name, o.total_amount
//                 FROM {$this->tables['reports']} o
//                 JOIN {$this->tables['users']} u ON o.user_id = u.id
//                 WHERE o.date BETWEEN :startDate AND :endDate
//                 ORDER BY o.date ASC";

//         if (!($this->db instanceof \PDO)) {
//             throw new \Exception('Database connection is not a valid PDO instance');
//         }

//         $stmt = $this->db->prepare($sql);
//         $stmt->bindParam(':startDate',$this->startDate );
//         $stmt->bindParam(':endDate', $this->endDate);
//         $stmt->execute();

//         return $stmt->fetchAll(\PDO::FETCH_ASSOC);
//     }
public function monthlySalesReports()
{ 
  $data = app()->models->Read("
  WITH Months AS (
    SELECT 
        FORMAT(DATEADD(MONTH, -n, GETDATE()), 'yyyy-MMM') AS MonthLabel,
        YEAR(DATEADD(MONTH, -n, GETDATE())) AS Y,
        MONTH(DATEADD(MONTH, -n, GETDATE())) AS M
    FROM (
        SELECT TOP (12) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) - 1 AS n
        FROM sys.objects
    ) t
)
SELECT 
    Months.MonthLabel AS month,
    ISNULL(SUM(S.TotalAmount), 0) AS total_sales
FROM Months
LEFT JOIN Orders S
    ON YEAR(S.OrderDate) = Months.Y
   AND MONTH(S.OrderDate) = Months.M
GROUP BY Months.MonthLabel
ORDER BY Months.MonthLabel");
    $months = [];
    $sales  = [];

    foreach ($data as $row) {
        $months[] = $row['month'];
        $sales[]  = $row['total_sales'];
    }   
    Arr::json(['months' => $months, 'sales' => $sales]);
}
    public function OrderReport()
    {
        
    Arr::jsonArr($this->Read("select * , C.CustomerName from  {$this->tables['Order']} O join Customers C on C.CustomerID = O.CustomerID where OrderDate between '{$this->startDate}' and '{$this->endDate}' "));

    }
    public function StockReport()
    {
        Arr::jsonArr($this->Read("select * from  {$this->tables['Products']} where StockQuantity <= ReorderLevel "));
    }
    public function totalOrders()
    {
        $data = $this->Read("select SUM(TotalAmount) as totalOrders from {$this->tables['Order']} where OrderDate between '{$this->startDate}' and '{$this->endDate}' ");
            Arr::json($data[0]['totalOrders']);
    }
    public function totalOrdersCount()
    {
        $data = $this->Read("select COUNT(OrderID) as countOrders from {$this->tables['Order']} where OrderDate between '{$this->startDate}' and '{$this->endDate}' ");
            Arr::json($data[0]['countOrders']);
    }
    public function BestSellingProduct()
    {
        $data = $this->Read("select TOP 1 P.ProductName, SUM(OD.Quantity) as TotalSold
        from OrderDetails OD
        join Products P on OD.ProductID = P.ProductID
        join Orders O on OD.OrderID = O.OrderID
        where O.OrderDate between '{$this->startDate}' and '{$this->endDate}'
        group by P.ProductName
        order by TotalSold DESC");
            Arr::json($data[0]['ProductName']);
    }
 


}
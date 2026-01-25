<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;
 Session()->start();

class Orders extends Models
{
    public  $table = 'Orders';
    public  $OrderID;
    public $items;
    public  $fillable =[];
    public $OrderDetailID ;
    public function __construct()
    {
         parent::__construct();
         $this->fillable=[
            "CustomerID"=> filter_input(INPUT_POST,"CustomerID", FILTER_SANITIZE_NUMBER_INT) ?? null,
            "EmployeeID" =>  Session()->EmployeeID ?? null,
            "ShippingAddress"=> filter_input(INPUT_POST,"ShippingAddress", FILTER_SANITIZE_STRING) ?? null,
        
                     
        ];
        
         $this->items= json_decode(  filter_input(INPUT_POST,"items") , true);
        
         $this->OrderID =filter_input(INPUT_POST,"OrderID", FILTER_SANITIZE_NUMBER_INT);
            $this->OrderDetailID =filter_input(INPUT_POST,"OrderDetailID", FILTER_SANITIZE_NUMBER_INT);
        }
    public function only()
    {
        Arr::jsonArr($this->Read("select * , (select COUNT(*) from OrderDetails where OrderID=Orders.OrderID ) as countOrder  from  {$this->table} join Customers on Orders.CustomerID=Customers.CustomerID "));
        
    }

    public function count()
    {
        Arr::jsonArr($this->Read("select count(*) as totalOrders from  {$this->table} "));
        
    }
    public function countMonthlySales()
    {
        Arr::jsonArr($this->Read("SELECT SUM(TotalAmount) as monthlySales FROM Orders WHERE MONTH(OrderDate) = MONTH(GETDATE()) AND YEAR(OrderDate) = YEAR(GETDATE()) "));
        
    }
   public function insert()
   {

    
        $rows = $this->examine(  $this->table ,['OrderID'=>$this->OrderID ]  );

  
        if ($rows == false  ) {
     
            $this->fillable['OrderID']= $this->OrderID;
       
           if( $this->create($this->table, $this->fillable))
           {    
            
                $this->items['OrderID']=$this->OrderID;
       

                if($this->create('OrderDetails', $this->items))
                {
                  
               

                    
                        Arr::json(["success" =>  true , 'message'=> "Order created successfully."]);
                    }else{
                        Arr::json(["success" => false,'message'=> "Failed to create order details."]);   
                    }

                }else{
                    Arr::json(["success" => false , 'message'=> "Failed to create order."]);   
                }

        } else {
                    
              
                $this->items['OrderID']=$this->OrderID;
                    
                    if($this->create('OrderDetails', $this->items))
                    {
                        Arr::json(["success" => true,'message'=> "Order created successfully."]);
                    }else{
                        Arr::json(["success" => false,'message'=> "Failed to create order details."]);   
                    }

            
        }
    }
    public function getOrderID()
    {
         Arr::json($this->Read("SELECT MAX(OrderID) as OrderID FROM {$this->table} "));
    }
    public function GetOrder()
    {
         Arr::json($this->Read("SELECT * FROM {$this->table}  join Customers on Orders.CustomerID=Customers.CustomerID WHERE OrderID={$this->OrderID} "));
    }
    public function getDetails()
    {
     
        Arr::jsonArr($this->Read(  "SELECT * FROM OrderDetails JOIN Products ON Products.ProductID=OrderDetails.ProductID WHERE OrderID={$this->OrderID}"));
    }
    public function update()
    {
        
        if($this->updata('Orders', [ 'Status'=>filter_input(INPUT_POST,"Status", FILTER_SANITIZE_STRING)],'OrderID=:OrderID', $this->OrderID))
        {
           // if($this->updata('OrderDetails', $this->items,  'OrderDetailID=:OrderDetailID',  $this->OrderDetailID))
            Arr::json(["success" => true,'message'=> "تم تحدتث بيانات الطلب بنجاح."]);
        }else{
            Arr::json(["success" => false,'message'=> "فشل في تحديث بيانات الطلب."]);   
        }

    }

    public function updateQuantity()
    {
       
        if($this->updata('OrderDetails', $this->items, 'OrderDetailID=:OrderDetailID',  $this->OrderDetailID))
        {
            Arr::json(["success" => true,'message'=> "تم تحديث الكمية بنجاح."]);
        }else{
            Arr::json(["success" => false,'message'=> "فشل في تحديث الكمية."]);   
        }
    }
    public function delete()
    {
        $this->dele('OrderDetails','OrderID=:OrderID',$this->OrderID);
        if($this->dele($this->table,'OrderID=:OrderID',$this->OrderID))
        {
          

            Arr::json( ["success" => true,'message'=> "Order deleted successfully."]);
        }else{
             Arr::json( ["success" => false,'message'=> "Failed to delete order."]);
        }   
           
    }
    public function deleteItem()
    {
        
        if( $this->dele('OrderDetails','OrderDetailID=:OrderDetailID', $this->items['OrderDetailID']))
          {
            Arr::json(["success" => true,'message'=> "تم حذف العنصر بنجاح."]);
        }else{
            Arr::json(["success" => false,'message'=> "فشل في حذف العنصر."]);   
        }
    }
}


<?php
namespace App\Models;
use Sectheater\Support\Arr;
use App\Models\Models;
class Customers extends Models
{
    public $table = "Customers";
    public $fillable = [] ;
    public $CustomerID; 
    public function __construct()
    {
         parent::__construct();
         $this->fillable=[
            "CustomerName"=>filter_input(INPUT_POST,"CustomerName", FILTER_SANITIZE_SPECIAL_CHARS)    ?? null,
            "Phone"=>filter_input(INPUT_POST,"Phone", FILTER_SANITIZE_NUMBER_INT) ?? null,
            "Email"=>filter_input(INPUT_POST,"Email", FILTER_SANITIZE_EMAIL) ?? null,
            "Address"=>filter_input(INPUT_POST,"Address", FILTER_SANITIZE_SPECIAL_CHARS) ?? null,
            "City" => filter_input(INPUT_POST,"City", FILTER_SANITIZE_SPECIAL_CHARS) ?? null,
         ];
          $this->CustomerID=filter_input(INPUT_POST,"CustomerID", FILTER_SANITIZE_NUMBER_INT) ?? null;
        

    }
    public  function only()
    {
        Arr::jsonArr($this->Read("SELECT *  FROM {$this->table} "));
    }
    public function insert()
    {
       
        if($this->create($this->table, $this->fillable))
        {
            Arr::json(['success'=>true,'message'=> 'تم اضافه بنجاح ']);

        }else{
             Arr::json(['success'=>false,'message'=> ' فشل اضافه']);
        }
        
    }
    public function update()
    {


        if($this->updata($this->table, $this->fillable,'CustomerID=:CustomerID', $this->CustomerID))
        {
            Arr::json(['success'=>true,'message'=> 'تم تعديل بنجاح ']);

        }else{
            Arr::json(['success'=>false,'message'=> 'فشل تعديل ']);
        }
      
        
    }
      public function search()
    {
        
        
        Arr::jsonArr($this->where($this->table, [ "CustomerName"=>filter_input(INPUT_POST,'CustomerName',FILTER_SANITIZE_STRING)]));
        
    }
        public function count()
    {
        Arr::jsonArr($this->Read("select count(*) as totalCustomers from  {$this->table} "));
        
    }
      public function delete()
    {
            if($this->dele($this->table, 'CustomerID=:CustomerID', $this->CustomerID))
            {
                Arr::json(['success'=>true,'message'=> 'تم حذف بنجاح']);
            }else{
                Arr::json(['success'=>false,'message'=>'فشل حذف '] );
            }
    }
    

}
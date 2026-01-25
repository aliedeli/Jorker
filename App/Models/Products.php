<?php 
namespace App\Models;

use Sectheater\Support\Arr;

class Products extends Models
{
    public $table = "Products";
    public $ProductID;
    public $fillable =[];

    public function __construct()
    {
         parent::__construct();
         $this->fillable=[
            "ProductName"=>filter_input(INPUT_POST,'ProductName',FILTER_SANITIZE_STRING),
            'catID'=>filter_input(INPUT_POST,'Category',FILTER_SANITIZE_NUMBER_INT),
            'UnitPrice'=> filter_input(INPUT_POST,'UnitPrice',FILTER_SANITIZE_NUMBER_INT),
            'QuantityPerUnit'=>filter_input(INPUT_POST,'QuantityPerUnit',FILTER_SANITIZE_NUMBER_INT),
            'SupplierID'=>filter_input(INPUT_POST,'SupplierID',FILTER_SANITIZE_NUMBER_INT),
            'comparePrice'=>  filter_input(INPUT_POST,'comparePrice',FILTER_SANITIZE_NUMBER_INT),
            'currency'=>filter_input(INPUT_POST,'currency',FILTER_SANITIZE_STRING),
            'code'=>filter_input(INPUT_POST,'code',FILTER_SANITIZE_STRING),
            'description'=>filter_input(INPUT_POST,'description',FILTER_SANITIZE_STRING),
         ];
         $this->ProductID = filter_input(INPUT_POST,'ProductID', FILTER_SANITIZE_NUMBER_INT);
         

         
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

       
        if($this->updata($this->table, $this->fillable,'ProductID=:ProductID', $this->ProductID))
        {
            Arr::json(['success'=>true,'message'=> 'تم تعديل بنجاح ']);

        }else{
            Arr::json(['success'=>false,'message'=> 'فشل تعديل ']);
        }
      
        
    }
    public function filter()
    {
        $catID= filter_input(INPUT_POST,'catID',FILTER_SANITIZE_NUMBER_INT);
        Arr::jsonArr($this->where( $this->table, [ "catID"=>$catID]));
    }
    public function count()
    {
        Arr::jsonArr($this->Read("select count(*) as totalProducts from  {$this->table} "));
        
    }
    public function write()
    {
        Arr::jsonArr($this->Read("SELECT *  FROM {$this->table} "));
    }
    public function search()
    {

        $this->query("SELECT * FROM {$this->table} WHERE caID=:catID and ProductName LIKE :search ");
        $this->bind(':search', '%'.$this->fillable['ProductName'].'%');
        $this->bind(':catID', $this->fillable['catID']);
        Arr::jsonArr( $this->fetchAll());

        
    }
    public function getone()
    {
        Arr::jsonArr($this->where($this->table, [ "ProductID"=>$this->ProductID  ]));
        
    }
    public function delete()
    {
            if($this->dele($this->table, 'ProductID=:ProductID', $this->ProductID))
            {
                Arr::json(['success'=>true,'message'=> 'تم حذف بنجاح']);
            }else{
                Arr::json(['success'=>false,'message'=>'فشل حذف '] );
            }
    }

}
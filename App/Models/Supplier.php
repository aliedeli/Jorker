<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class Supplier extends Models
{
    public $table = "Suppliers";
    public $fillable = [] ;
    public $SupplierID;

    public function __construct()
    {
         parent::__construct();
         $this->fillable=[
            "SupplierName"=> filter_input(INPUT_POST,"SupplierName", FILTER_SANITIZE_STRING),
            "Phone" =>filter_input(INPUT_POST,"Phone", FILTER_SANITIZE_NUMBER_INT),
            "Email"=> filter_input(INPUT_POST,"email", FILTER_VALIDATE_EMAIL),
            "Address"=> filter_input(INPUT_POST,"address", FILTER_SANITIZE_STRING),
            "City"=> filter_input(INPUT_POST,"city", FILTER_SANITIZE_STRING)
         ];
         $this->SupplierID =filter_input(INPUT_POST,"SupplierID", FILTER_SANITIZE_NUMBER_INT);

       
        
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
   

        if($this->updata($this->table, $this->fillable, 'SupplierID=:SupplierID',$this->SupplierID))
        {
        Arr::json(['success'=>true,'message'=> 'تم  تعديل بنجاح ']);

        }else{
             Arr::json(['success'=>false,'message'=> 'فشل تعديل ']);
        }     

    }
    public function delete()
    {
        if($this->dele($this->table,'SupplierID=:SupplierID', $this->SupplierID))
        {
        Arr::json(['success'=>true,'message'=> 'تم حذف بنجاح ']);

        }else{
             Arr::json(['success'=>false,'message'=> ' فشل حذف']);
        }   
    }
    public function write()
    {
        Arr::jsonArr($this->Read("SELECT * FROM {$this->table}"));
    }
    public function search()
    {
         Arr::jsonArr($this->where($this->table, [ "SupplierName"=>filter_input(INPUT_POST,'SupplierName',FILTER_SANITIZE_STRING)]));

    }

}
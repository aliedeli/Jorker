<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class Warehouses extends Models
{
     public  $table = 'Warehouses';
     public  $primaryKey ;
    public  $fillable = [];

    public function __construct()
    {
         parent::__construct();
            $this->primaryKey = filter_input(INPUT_POST, 'WarehouseID',FILTER_VALIDATE_INT) ?? null;
            $this->fillable = [
                'WarehouseName' => filter_input(INPUT_POST, 'WarehouseName',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
                ,'Location' => filter_input(INPUT_POST, 'Location',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
                ,'ManagerID' => filter_input(INPUT_POST, 'EmployeeID',FILTER_VALIDATE_INT) ?? null
            ];
    }
    public function  only() {
        Arr::jsonArr($this->Read("SELECT  w.WarehouseID as WarehouseID , w.WarehouseName as WarehouseName , w.Location as Location , e.FullName as FullName FROM {$this->table} as w left JOIN Employees as e ON e.EmployeeID = w.ManagerID"));
    }
    public function  insert()
    {

         if($this->create($this->table , $this->fillable))
         {
            Arr::json(['success'=>true,'message'=> 'تم الإضافة بنجاح']);
            }else{
                Arr::json(['success'=>false,'message'=> 'فشل الإضافة']);
            }
    }
    public function  update()
    {
        if($this->updata($this->table , $this->fillable , 'WarehouseID=:WarehouseID',$this->primaryKey ))
        {
           Arr::json(['success'=>true,'message'=> 'تم التعديل بنجاح']);
           }else{
               Arr::json(['success'=>false,'message'=> 'فشل التعديل']);
           }
    }
    public function  delete()
    {
        if($this->dele( $this->table , 'WarehouseID=:WarehouseID',$this->primaryKey ))
        {
           Arr::json(['success'=>true,'message'=> 'تم الحذف بنجاح']);
           }else{
               Arr::json(['success'=>false,'message'=> 'فشل الحذف']);
           }
    }

}
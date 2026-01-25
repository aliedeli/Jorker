<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class Employees extends Models
{
    protected $table = 'Employees';
    protected $primaryKey = [];
    public $allowedFields = [];

    public function __construct()
    {
         parent::__construct();
        $this->allowedFields['FullName'] = filter_input(INPUT_POST,"FullName", FILTER_SANITIZE_STRING);
        $this->allowedFields['Phone'] = filter_input(INPUT_POST,"Phone", FILTER_SANITIZE_STRING);
        $this->allowedFields['Email'] = filter_input(INPUT_POST,"Email", FILTER_SANITIZE_EMAIL);
        $this->allowedFields['HireDate'] = filter_input(INPUT_POST,"HireDate", FILTER_SANITIZE_STRING);
        $this->allowedFields['WarehouseID'] = filter_input(INPUT_POST,"WarehouseID", FILTER_SANITIZE_NUMBER_INT);
        $this->primaryKey['EmployeeID'] = filter_input(INPUT_POST,"EmployeeID", FILTER_SANITIZE_NUMBER_INT);
    }
    public function only()
    {
        Arr::jsonArr($this->Read("SELECT * FROM {$this->table}"));
    
    }
    public function insert()
    {
       
            if ($this->create($this->table, $this->allowedFields)) {
                Arr::json(["success" => true, 'message' => "تم إنشاء الموظف بنجاح."]);
            } else {
                Arr::json(["success" => false, 'message' => "فشل في إنشاء موظف."]);
            }
    }
    public function update()
    {
        if ($this->updata($this->table, $this->allowedFields  , 'EmployeeID=:EmployeeID', $this->primaryKey['EmployeeID']   )) {
            Arr::json(["success" => true, 'message' => "تم تحديث الموظف بنجاح."]);
        } else {
            Arr::json(["success" => false, 'message' => "فشل تحديث بيانات الموظف."]);
        }   
    }
        public function delete()
    {
        if($this->dele($this->table,'EmployeeID=:EmployeeID', $this->primaryKey['EmployeeID'] ))
        {
        Arr::json(['success'=>true,'message'=> 'تم حذف بنجاح ']);

        }else{
             Arr::json(['success'=>false,'message'=> ' فشل حذف']);
        }   
    }

    public function search()
    {
       Arr::jsonArr($this->where($this->table, ['FullName' => $this->allowedFields['FullName']]));
    }

}
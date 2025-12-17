<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class User extends Models
{
    public $UserID;

    public function __construct()
    {
        $this->table = "Users";
        $this->primaryKey = "id";
    $this->fillable = [
        'EmployeeID' =>2 ,'Username' => 'ali','Password' =>123,'Salt'=>0,'Role'=>'موظف','IsActive'=>1
        ];
        
        

    }
    public function  insert()
    {
         $this->create($this->table, $this->fillable);
        
    }
    public function update()
    {
       $this->updata($this->table, $this->fillable,'UserID=:UserID', 12);
    }
    public function delete()
    {

    }
    public function write()
    {
        Arr::jsonArr($this->Read("SELECT * from  {$this->table} as t left join Employees as e on  t.EmployeeID=e.EmployeeID  "));

    }
}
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
        $this->primaryKey = filter_input(INPUT_POST, 'UserID',FILTER_VALIDATE_INT) ?? null;
        $this->fillable = [
            'EmployeeID' => filter_input(INPUT_POST, 'EmployeeID',FILTER_VALIDATE_INT) ?? null
            ,'Username' => filter_input(INPUT_POST, 'userName',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            ,'Password' => filter_input(INPUT_POST, 'Password',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            ,'Salt'=> filter_input(INPUT_POST, 'Salt',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            ,'Role'=> filter_input(INPUT_POST, 'Role',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            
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
    public function checkUsername()
    {
        if( $this->where( $this->table ,['Username'=>$this->fillable['Username']]))
        {
            Arr::json(['success'=>false,'message'=> 'اسم المستخدم موجود بالفعل ']);
        }else{
            Arr::json(['success'=>true,'message'=> 'اسم المستخدم متاح ']);
        }
      
      
    }
    public function write()
    {
        Arr::jsonArr($this->Read("SELECT  * from  {$this->table} as t left join Employees as e on  t.EmployeeID=e.EmployeeID  "));

    }
}
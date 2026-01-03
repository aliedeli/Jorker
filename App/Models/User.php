<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;
use Sectheater\Support\Hash;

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
            ,'Password' => Hash::check(filter_input(INPUT_POST, 'Password',FILTER_SANITIZE_FULL_SPECIAL_CHARS)) ?? null
            ,'Salt'=> filter_input(INPUT_POST, 'Salt',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            ,'Role'=> filter_input(INPUT_POST, 'Role',FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? null
            
            ];
        
        

    }
    public function  insert()
    {
         if($this->create($this->table, $this->fillable))
         {
            Arr::json(['success'=>true,'message'=> 'تم الإضافة بنجاح']);
            }else{
                Arr::json(['success'=>false,'message'=> 'فشل الإضافة']);
            }
            
        
    }
    public function update()
    {
       
        
       if($this->updata($this->table, $this->fillable,'UserID=:UserID', $this->primaryKey))
       {
            Arr::json(['success'=>true,'message'=> 'تم التحديث بنجاح']);
       }else{
            Arr::json(['success'=>false,'message'=> 'فشل التحديث']);
       }
       
    }
    public function delete()
    {
        if( $this->dele($this->table,'UserID=:UserID', $this->primaryKey))
        {
            Arr::json(['success'=>true,'message'=> 'تم الحذف بنجاح']);
       }else{
            Arr::json(['success'=>false,'message'=> 'فشل الحذف']);
       }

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
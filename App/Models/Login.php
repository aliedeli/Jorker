<?php
namespace App\Models;

use Sectheater\Support\Arr;
use Sectheater\Support\Hash;

class Login extends Models 
{
    protected $table = "Users";
    public $fillable = [] ;
    public $Username;
    public $Password;
    
    public function __construct()
    {
        
         $this->Username = filter_input(INPUT_POST,"Username", FILTER_SANITIZE_STRING);
        $this->Password = filter_input(INPUT_POST,"password", FILTER_SANITIZE_STRING);
        
    }
    public function login()
    {

        $this->query("select * from {$this->table} where Username=:Username ");
        $this->bind(":Username", $this->Username);
        $this->execute();
        $resolve=$this->fetchAll();
        if($resolve)
        {
            if(Hash::verify($this->Password,$resolve[0]['Password']))
            {


                Arr::json(['status'=> true,'href'=>'/','message'=> 'تم تسجيل الدخول بنجاح ']);
                Session()->start();
                Session()->UserID =$resolve[0]['UserID'];
                Session()->Username=$resolve[0]['Username'];
                Session()->EmployeeID=$resolve[0]["EmployeeID"];
              
                $this->updata($this->table, ['LastLogin' => date('Y-m-d H:i:s'),'IsActive' => true] ,'UserID=:UserID',$resolve[0]['UserID']);

            }else{
                 Arr::json(['status'=> false,'message'=> ' اسم المستخدم 
             او كلمة المر خطأ ']);
            }
           
        }else{
             Arr::json(['status'=> false,'message'=> ' اسم المستخدم 
             او كلمة المر خطأ ']);
        }
            
       
    }
}
<?php
namespace App\Models;
use App\Models\User;
use App\Models\Login;
use App\Models\Supplier;
use Sectheater\Support\Arr;
class Post  
{
    public $nameClass=[];
    public $action;
    public $method;
    public function __construct()
    {
        $this->nameClass['user']= User::class;
        $this->nameClass['login']= Login::class;
        $this->nameClass['items']= Products::class;
        $this->nameClass['supplier']= Supplier::class;
        $this->nameClass['cat']=Category::class;
        $this->nameClass['cust']=Customers::class;
        $this->nameClass['orders']=Orders::class;
        $this->nameClass['return']=Returns::class;
        $this->nameClass['employees']=Employees::class;
        $this->nameClass['ware']=Warehouses::class;
        $this->nameClass['report']=Report::class;
        $this->action=$_POST['action'] ?? null ;
        $this->method=$_POST['method'] ?? null;
        $this->method=strtolower($this->method);
        $this->action=strtolower($this->action);
       
    }
    public function get($name)
    {
        return $this->nameClass[$name];
    }
    
    public function resolve()
    {
        if($_SERVER['REQUEST_METHOD'] === 'POST')
        {
            
            if(array_key_exists($this->action,$this->nameClass))
            {
               
                
              if(method_exists(  $this->nameClass[$this->action ],  $this->method) ){
           
            call_user_func([ new $this->nameClass[$this->action ], $this->method], []);
               
               
            }else{
                 Arr::json(['success'=>true ,'message'=> 'لا تملك صلاحية في الموصل لهذا الصفحه ']);
            }

        }else{
                Arr::json(['success'=>true ,'message'=> 'لا تملك صلاحية في الموصل لهذا الصفحه ']);
            }
        }

    }

}
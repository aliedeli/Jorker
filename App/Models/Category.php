<?php 

namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class Category extends Models
{
    public $table ="Category";

    public $fillable =[];
    public $CatID;

    public function __construct()
    {
         parent::__construct();
         $this->fillable=[
            "CatName"=>filter_input(INPUT_POST,"name", FILTER_SANITIZE_STRING)
         ];
         $this->CatID = filter_input(INPUT_POST,"CatID", FILTER_SANITIZE_NUMBER_INT);

    }
    public function insert()
    {
     
       if($this->create($this->table,$this->fillable))
       {
           Arr::json(['success'=>true,'message'=> 'تم اضافه بنجاح ']);
       }else{
          Arr::json(['success'=>false,'message'=> ' فشل اضافه']);
       }
       
    }
    public function update()
    {
        if($this->updata($this->table,$this->fillable,'CatID=:CatID',$this->CatID))
        {
            Arr::json(['success'=>true,'message'=> 'تم تعديل بنجاح']);
        }else{
            Arr::json(['success'=>false,'message'=> 'فشل تعديل ']);
        }
    }
    public function write()
    {
         Arr::jsonArr($this->Read("SELECT * FROM {$this->table}"));
    }
        public function search()
    {
        
        
        Arr::jsonArr($this->where($this->table, $this->fillable));
        
    }
    public function delete()
    {
        if($this->dele($this->table, 'CatID=:CatID', $this->CatID))
          {
            Arr::json(['success'=>true,'message'=> 'تم حذف بنجاح']);
          
        }else
        {
                Arr::json(['success'=>false,'message'=>'فشل حذف '] );
        }
    }


}
<?php
namespace App\Models;
use config\Database;
use  Sectheater\Support\Arr;

class Models extends Database
{

    protected $table = "";
    protected $primaryKey = "id";
    public $fillable = [] ;
    protected $casts = [
        ""=> "integer",
        ] ;
     

    public $db;
    public function __construct()
    {
        parent::__construct();

    }
    
    public function query($sql)
    {
        $this->db = self::conn()->prepare($sql);
    }
    public function bind($param, $vlaue, $type = null)
    {
        switch (!empty($vlaue)) {
            case is_int($vlaue):
                $type = \PDO::PARAM_INT;
                break;
            case is_bool($vlaue):
                $type = \PDO::PARAM_BOOL;
                break;
            case is_string($vlaue):
                $type = \PDO::PARAM_STR;
        }
      
        $this->db->bindParam($param, $vlaue, $type);
    }
    public  function lastID()
    {
        return self::conn()->lastInsertId();
    }

    public function fetchAll()
    {
        return $this->db->fetchAll(\PDO::FETCH_ASSOC);
    }
    public function execute()
    {
        return $this->db->execute();
    }
    public function Read($sql)
    {
        $this->query($sql);
        $this->execute();
        return $this->fetchAll();
    }
    public function create($table, $data)
    {
   
      $sql="INSERT INTO $table (" ;
      foreach ($data as $k =>$v) 
        {
            $sql.= $k.',';
        }
       $sql= trim($sql ,',');
        $sql.=") VALUES(";
         foreach ($data as $k => $v) 
        {
            $sql.= ':'.$k.',';
        }
      
         $sql= trim($sql ,',');
        $sql.= ')';
    
         $this->query($sql);
        foreach($data as $k => $v) 
        {
            $this->bind(':'.$k, $v ?? null);

        }

        if($this->execute())
        {
            return true;
        }else{
            return false;
        }

    }
    public function dele($table,$where,$id)
    {
    
        $sql= 'DELETE  FROM '. $table .' WHERE ' . $where  ;
       
            $where = explode(':', $where);

        $this->query($sql);
        $this->bind(':'.$where[1] , $id);

        if( $this->execute() )
        {
            return true;
        }

        return false;
    }
    public function updata($table, $data, $where,$id=null)
    {
        $sql= "UPDATE  $table SET  " ;
        foreach ($data as $k => $v)
        {
            $sql.= "$k=:$k,";
        }
        $sql= trim($sql ,",");
        $sql.= ' WHERE '.$where;
    
        $where=explode('=', $where);
       
      $this->query($sql);
      foreach($data as $k => $v)
      {
        $this->bind(':'.$k, $v ?? null);
      }
       $this->bind($where[1], $id ?? null);
        if($this->execute())
        {
            return true;
        }else{
            return false;
        }
    }
    public function where($table, $where , $whereva='')
    {   
        $sql= 'SELECT * FROM '. $table  .' WHERE ';
           
            foreach($where as $key => $value) 
            {
                $sql.=  $key .' LIKE   :'. $key . "  $whereva ";
            }
            $sql= trim($sql , $whereva);
         
             $this->query($sql);
             foreach($where as $key => $value)
             {
                $this->bind(':'.$key, '%'.$value.'%' ?? null);
             }
             $this->execute();
         return   $this->fetchAll();
          
    }
    public function examine($table, $where)
    {
        $sql= 'SELECT * FROM '. $table .' WHERE ' ;
         foreach($where as $key => $value) 
            {
                $sql.=  $key .' =   :'. $key . ' OR ';
            }
            $sql= trim($sql ,' OR ');
        ;

             $this->query($sql);
             foreach($where as $key => $value)
             {
                $this->bind(':'.$key,$value ?? null);
             }
             $this->execute();
             if( $this->fetchAll() )
             {
                return true;
             }
         return   false;
    }
}


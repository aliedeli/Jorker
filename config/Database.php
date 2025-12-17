<?php

namespace Config;

class Database
{
     private $host;
    private $prot;
    private $user;
    private $pwd;
    private $dbName;
    
    protected $conn;
  private static $instance = null;
    public function __construct()
    {
        $this->host = env('DB_HOST','127.0.0.1');;
        $this->prot = env('DB_PORT','1433');
        $this->user = env('DB_USERNAME','sa');
        $this->pwd = env('DB_PASSWORD','');
        $this->dbName = env('DB_NAME','SalesAndInventoryDB');
        try{
            $conn= new \PDO("sqlsrv:server=_ALI;TrustServerCertificate=true; Database= $this->dbName", $this->user, $this->pwd);
            $conn->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION );

            $this->conn = $conn;
        }
        catch(\PDOException $e){
            $this->conn = null;
        }

    }
        public static function conn() {
        if (self::$instance === null) {
            self::$instance = new Database();
        }

        return self::$instance->conn;
    }
}
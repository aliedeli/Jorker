<?php 
namespace Sectheater\Support;
use  App\Models\Models;

use SessionHandler;
//extends SessionHandler
class Session extends SessionHandler

{
    private $sessionName="MYMVC";
    private $sessionMacLifetime=0;
    private $sessionSSL=false;
    private $sessionHTTPOnly=true;
    private $sessionPath= "/";
    private $sessionDomain = '';
   // private $sessionSavePath= ''. base_path() . '/src/Support/session/';
    private $sessionCipherAlgo="AES-128-ECB";
    private $sessionCipherMode=OPENSSL_RAW_DATA;
    private $sessionCipherKey= 'WYCRYPT@2025';
    private $ttl=15;
   public function __construct()
   {
 
   
        ini_set('session.use_cookies',1);
        ini_set('session.use_only_cookies',1);
        ini_set('sessiob.use_trans_sid',0);
        ini_set('session.use_handler','files');
        
        session_name($this->sessionName);
       session_save_path(base_path() . '/src/Support/session/');
        session_set_cookie_params($this->sessionMacLifetime,
        base_path() . '/src/Support/session/',
        $this->sessionDomain,
        $this->sessionSSL,
        $this->sessionHTTPOnly
     );
     session_set_save_handler($this,true);

   }
   public function __get($key)
   {
    return  $_SESSION[$key] ?? null;
   }
   public function __set($key, $value)
   {
        $_SESSION[$key] = $value;
   }



   public function __isset($key)
   {
    return isset($_SESSION[$key]);
   }
   public function read($id): string
   {
    return openssl_decrypt(base64_decode(parent::read($id)), $this->sessionCipherAlgo, $this->sessionCipherKey, $this->sessionCipherMode);
   }
   public function write( $id, $data ): bool
   {
    return parent::write($id, base64_encode(openssl_encrypt($data,$this->sessionCipherAlgo,$this->sessionCipherKey,$this->sessionCipherMode)));
   }
   private function setSessionStarttime()
   {
        if(!isset($this->sessionStartTime))
            {
                $this->sessionStartTime = time();

            }
            return true;

   

   }
   public function keyValidity($key)
   {
        return isset($_SESSION[$key]) ? true : false;

   }
   private function checkSessionValidity()
   {
        if((time() - $this->sessionStartTime ) > ($this->ttl * 60))
        {
            $this->renewSession();
        }
        return true;
   }
   private function renewSession()
   {
    $this->sessionStartTime = time();
    return session_regenerate_id(true);

   }
   public function start()
   {
    if ( session_status() == PHP_SESSION_NONE) {
            session_start();
               $this->setSessionStarttime();
               $this->checkSessionValidity(); 

            

         }

   }
     public function out()
    {
       if(isset($_GET['out']))
       {
      
          app()->models->updata('Users',["IsActive"=>false],'UserID=:UserID',$this->UserID);
         app()->models->updata('Employees',["IsActive"=>false],'EmployeeID=:EmployeeID',$this->EmployeeID);
            self::stop();
             header('Location: /login');
           
            
         
       }
    }
   public function stop()
   { 
     session_unset();
    setcookie(
     $this->sessionName,'', 
     time() - $this->sessionStartTime,'/'
    , $this->sessionDomain,$this->sessionSSL,
    $this->sessionHTTPOnly);

   }

   public function unset($key)
   {
      if (isset($_SESSION[$key])) {
          unset($_SESSION[$key]);
          return true;
      }
      return false;
   }

   public function flush()
   {
      $_SESSION = [];
      return true;
   }

}
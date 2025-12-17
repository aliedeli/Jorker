<?php
namespace Sectheater\Http;

class Request
{
    protected $request;
    protected $response;

    public function  method()
    {
        return strtolower( $_SERVER["REQUEST_METHOD"]);
    }
    public function path()
    {
        $path = $_SERVER["REQUEST_URI"] ?? '/';

        return str_contains($path,'?') ? explode('?', $path)[0] : $path;
    }

     public function all()
    {
        return $_REQUEST;
    }
    // public function __get($name)
    // {
      
    //     if(isset($_GET[ $name ]))
    //     {
    //         return $_GET[ $name ];
    //     }else{
    //         return null;
    //     }
    // }
    public function __get($key)
    {
        echo $key;
        return isset($_REQUEST[$key]) ? $_REQUEST[$key] : null;
    }
    public function post($key, $default = null)
    {
        return isset($_POST[$key]) ? $_POST[$key] : $default;
    }   
  


}
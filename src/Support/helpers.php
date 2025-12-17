<?php

use Sectheater\Application;
use Sectheater\Support\Session;
use Sectheater\view\View;

if(!function_exists("env")){
    function env($key, $default = null)
    {
        return $_ENV[$key] ?? value($default);
    }
}
if(!function_exists("value")){
    function value($value)
    {
        return ($value instanceof Closure )? $value() : $value;
    }
}
if(!function_exists("base_path")){
    function base_path()
    {
        return dirname( __DIR__) ."/../";
    }
    
}
if(!function_exists("view_path")){
    function view_path()
    {
        return base_path()."views/";
    }
    
}
if(!function_exists("view")){
    function view($view, $params = [])
    {
         View::make($view, $params);
    }
}
if(!function_exists("App")){
    function app()
    {
        static $instance= null;
        if(!$instance )
        {
            $instance = new Application();
        }
      return $instance;
    }
}
if(!function_exists("Session")){
    function Session()
    {
        static $instance= null;
        if(!$instance )
        {
            $instance = new Session();
        }
      return $instance;
    }
}
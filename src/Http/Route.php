<?php
namespace Sectheater\Http;

use Sectheater\view\View;

class Route
{
    public static array $routes = [];
    public Request $request;
    public  Response $response;

    public function __construct( Request $request, Response $response)
    {
        $this->request = $request;
        $this->response = $response;

    }
   
    public static function get($route , $action)
    {
        self::$routes['get'][$route] = $action;

    }
    public static function post($route , $action)
    {
        self::$routes['post'][$route] = $action;
    }
   public  function resolve()
   {
        $path = $this->request->path();
        $method = $this->request->method();
        // if ($method == 'GET') {
        //     return $this->response;
        // }
        $action=self::$routes[$method][$path] ?? false;
           

        if(!array_key_exists($path, self::$routes[$method]))
        {
            View::makeError('404');
        }
        if (!$action)
        {
            return ;

        }
        if(is_callable($action))
        {
            call_user_func($action, []);
        }

        if(is_array($action))
        {
          call_user_func([new $action[0] , $action[1]], []);

        }

   }
   

}
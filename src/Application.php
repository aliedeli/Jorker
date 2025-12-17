<?php
namespace Sectheater;

use App\Models\Models;
use Sectheater\Http\Request;
use Sectheater\Http\Response;
use Sectheater\Http\Route;
use App\Models\Post;
use Config\Database;
use Sectheater\Support\Session;

class Application
{
    public Route $route;
    public Request $request;
    public Response $response;
    public Session $session;
    public Models $models;
   
    public Post $post;
    public function __construct()
    {
        $this->request = new Request();
        $this->response = new Response();
        $this->post = new Post();
        $this->models=new Models();

        $this->route = new Route($this->request, $this->response);
       
        
    }
    public function run()
    {
        $this->route->resolve(); 
       
    }
    public function __get($name)
    {
        if(property_exists($this, $name))
        {
            return $this->$name;
        }
    }
    public function __set($name, $value)
    {
        $this->$name = $value;
    }

	
}
<?php
namespace App\Controllers;

use Sectheater\view\View;

class HomeController
{
    public function index()
    {
       
        return view("home");

    }
    public function login()
    {
        return view("login");
    }
    public function users()
    {
        return view('users');
    }
    public function Products()
    {
        return view('Products');
    }
    public function category()
    {
        return view('Category');
    }
    public function Supplier()
    {
        return view('Supplier');
    }
    public function customers()
    {
        return view('Customers');
    }
    public function Orders()
    {
        return view('Orders');
    }
    public function Employees()
    {
        return view('Employees');
    }
    public function p()
    {
        return view('Inventory');
    }
    public function Warehouses()
    {
        return view('Warehouses');
    }
    public function Report()
    {
        return view('Report');
    }
}
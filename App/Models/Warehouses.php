<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;

class Warehouses extends Models
{
     public  $table = 'Warehouses';

    public function __construct()
    {
         parent::__construct();
    }
    public function  only() {
        Arr::jsonArr($this->Read("SELECT * FROM {$this->table}"));
    }

}
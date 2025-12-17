<?php

use Sectheater\Http\Request;
use Sectheater\Http\Response;
use Sectheater\Http\Route;
use Dotenv\Dotenv;
use Sectheater\Support\Arr;
use config\Database;

require_once __DIR__ .'/../src/Support/helpers.php';
require_once base_path() . '/vendor/autoload.php';
require_once base_path() . '/routes/web.php';

$dotenv = Dotenv::createImmutable(base_path());
$dotenv->load();




app()->run();





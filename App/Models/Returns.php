<?php
namespace App\Models;
use App\Models\Models;
use Sectheater\Support\Arr;
class Returns extends Models
{
    public $table = 'Returns';
    public $fillable = [];
    public function __construct()
    {
        parent::__construct();
        $this->fillable['OrderID'] = filter_input(INPUT_POST, 'OrderID', FILTER_SANITIZE_NUMBER_INT) ?? null;
      
        $this->fillable['Reason'] = filter_input(INPUT_POST, 'reason', FILTER_SANITIZE_STRING) ?? null;
     
    }
    public function order()
    {
        if($this->create($this->table, $this->fillable))
        {
            Arr::json(['success' => true, 'message' => 'Return request created successfully.']);
        }else{
            Arr::json(['success' => false, 'message' => 'Failed to create return request.']);
        }
    }
    public function retunItems()
    {
        $this->fillable['ProductID'] = filter_input(INPUT_POST, 'ProductID', FILTER_SANITIZE_NUMBER_INT) ?? null;
        $this->fillable['Quantity'] = filter_input(INPUT_POST, 'Quantity', FILTER_SANITIZE_NUMBER_INT) ?? null;
      
        if($this->create($this->table, $this->fillable))
        {
            Arr::json(['success' => true, 'message' => 'Return request created successfully.']);
        }else{
            Arr::json(['success' => false, 'message' => 'Failed to create return request.']);
        }
    }

}
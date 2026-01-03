<?php
namespace Sectheater\Support;

class Hash
{
    public static function make($value )
    {
        return password_hash($value, PASSWORD_DEFAULT);
    }
    
    public static function hash($value)
    {
        return sha1($value);
    }
    public static function verify($value, $hashedValue)
    {
        return password_verify($value, $hashedValue);
    }
    public static function check($value)
    {
    
        if(strlen($value) >50){
 
                return $value;
        }else{
           return self::make($value);
        }
    }
    
}
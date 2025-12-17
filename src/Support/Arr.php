<?php
namespace Sectheater\Support;

use ArrayAccess;

class Arr
{
    public static function only($array, $keys)
    {
        return array_intersect_key($array, array_flip((array) $keys));
    }  
    public static function forget(&$array, $key )
    {
        $orignial= &$array;
        $keys = (array)$key;
        if(!count($keys))
        {
            return;
        }
        foreach($keys as $key)
        {
            if(static::exists($array,$key))
            {
                unset($array[$key]);
                continue;
            }
            $parts = explode(".", $key);
            while(count($parts)  > 1 )
            {
                $part = array_shift($parts);
                if(isset($array[$part]) && is_array( $array[$part] ))
                {
                    $array = &$array[$part];
                }else{
                    continue;
                }
            }
            unset($array[array_shift($parts)]);
        }
  

    }
    public static function except($array, $keys)
    {
       return  static::forget($array, $keys);
    }
    public static function flatten($array, $depth = INF)
    {
        $result=[];
        foreach($array as $item)
        {
            if(!is_array($item))
            {
                $result[] = $item;

            }elseif($depth== 1)
            {
                $result = array_merge($result, array_values($item));
            }   
            else{
                $result = array_merge($result, static::flatten($item, $depth -1));

            }

        }
        return $result;

    }
    public static function set(&$array, $key, $value)
    {
        if(is_null($key))
        {
            return array_push($array, $value);
        }
        $keys= explode(".", $key);
        while(count($keys)> 1)
        {
           $key=array_shift($keys);
           $array= &$array[$key];
        }
        $array[array_shift($keys)]=$value;
        return $array;

    }
    public static function unset(&$array, $keys)
    {
        static::set($array, $keys,null);
    }
    public static function get($array, $keys, $default = null)
    {
        if(!static::accessible($array))
        {
            return value($default);
        }
        if(is_null($keys))
        {
            return $array;
        }
        if(static::exists($array, $keys))
        {
            return $array[$keys];
        }
        if(!str_contains($keys,"."))
        {
            return $array[$keys] ?? value($default);
        }
        foreach(explode(".", $keys) as $segment)
        {
            if(static::accessible($array) && static::exists($array, $segment))
            {
                $array = $array[$segment];
            }else{
                return value($default);
            }
        }
        return $array;
    }
    public static function accessible($array)
    {
        return is_array($array) || $array instanceof ArrayAccess;

    } 
    public static function jsonArr($array)
    {
        $r= [];
        foreach($array as $key)
        {
            array_push($r, $key);
        }
        echo  json_encode( $r );
    }
    public static function json($array)
    {
       echo   json_encode($array);
    }
    public static function exists($array, $key)
    {   
        if($array instanceof ArrayAccess)
        {
            return $array->offsetExists($key);
        }

        return array_key_exists($key, $array);
    } 
    public static function has($array, $keys)
    {
       if(is_null($keys))
       {
        return false;
       }
       $keys = (array) $keys;
       if($keys === [])
       {
        return false;

       }

       foreach($keys as $key)
       {
         $sunArray= $array;
         if(static ::exists($array, $key))
         {
            continue;
         }
         foreach(explode(".", $key) as $segment)
         {
            if(static ::accessible($array) && static ::exists($sunArray, $segment))
            {
                $sunArray = $sunArray[$segment];
            }else{
                return false;
            }
         }

       }
       return true;

    }
    public static function last($array, callable $callable = null, $default = null)
    {
        if(is_null($callable))
        {
            return empty($array)  ? value($default) : end($array);
        }
        return static::first(array_reverse($array,true), $callable, $default);

    }
    public static function first($array, callable $callable = null, $default = null)
    {
        if(is_null($callable))
        {
            if(empty($array))
            {
                return value($default);
            }
        
        foreach($array as $item)
        {
            return $item;
        }
    }
    foreach ($array as $key => $value)
    {
        if(call_user_func($callable, $value, $key))
        {
            return $value;
        }
    }
    return value($default);

    }

}

<div class="container-login">
   <?php

use Sectheater\Support\Hash;

?>

<div class="login">
        <div class="title">
        تسجيل الدخول       
 </div>
     <form id="FormLogin" >
        <div class="input">
            <div class="icon">
                <i class="fa-solid fa-user"></i>
            </div>
            <div class="value">
                <input type="text" name='Username' placeholder="اسم مستخدم">
            </div>
        </div>
        <div class="input">
            <div class="icon">
              <i class="fa-solid fa-lock"></i>
            </div>
            <div class="value">
                <input type="password" name='password' placeholder="كلمة السر">
            </div>
        </div>
        <div class="button">
            <button type="submit" class="btn bg-primary"> 
                دخول
            </button>
        </div>
     </form>
    </div>
   
</div>

<script   src="js/login.js"></script>
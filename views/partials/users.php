<div class="box-items  addUsers" id="addUsersBox">
      <div class="title">
        <h2>
            إضافة مستخدم جديد
        </h2>
        <samp>املأ بيانات المستخدمين بدقة — الحقول التي تحمل علامة * إلزامية.</samp>
    </div>
    <form >
        <div class="grid">
            <div class="row">
                     <div class="input">
            <div class="text">
                اسم المستخدم 
            </div>
            <div class="value">
                <input type="text" name="userName" id="username"  required>
                <samp id="text-username">
                يجب أن يكون اسم المستخدم فريدًا.
            </samp>
            </div>
        
        </div>
    </div>
    <div class="row">
        <div class="input">
        <div class="text">
            كلمة المرور 
        </div>
        <div class="value">
            <input type="password" name="Password" id="Password" placeholder="كلمة المرور" required>
        </div>
     </div>
    </div>
     <div class="row">
                <div class="input">
                    <div class="text">
                      ربط الموظف
                    </div>
                    <div class="value">
                        <select name="EmployeeID" id="titleEmployees" required>
                        </select>
                    </div>
                </div>
            </div>
        <div class="row">
            <div class="input">
            <div class="text">
               نبذة عن المستخدم
            </div>
            <div class="value">
                <textarea name="Salt" id="Salt" cols="100" rows="2"></textarea>
            </div>
            </div>
        </div>
            
            <div class="row">
                <div class="input">
                    <div class="text">
                      دور المستخدم
                    </div>
                    <div class="value">
                        <input type="text" name="Role" id="Role" required>
                    </div>
                </div>
            </div>
            <div class="button">
                <button type="button" id="Cloes"  class="Cloes btn btn-outline">إلغاء</button>
                <button type="submit" class="btn hover-primary">حفظ</button>
            </div>

        </div>
    
    </form>
</div>
<div class="box-items  Warehouse" id="Warehouse">
      <div class="title">
        <h2>
          إضافة المستودع جديد 
        </h2>
        <samp>املأ بيانات المستخدمين بدقة — الحقول التي تحمل علامة * إلزامية.</samp>
    </div>
    <form >
        <div class="grid">
            <div class="row">
                     <div class="input">
            <div class="text">
              اسم المستودع
            </div>
            <div class="value">
                <input type="text" name="WarehouseName" id="WarehouseName"  required>
                
            </div>
        
        </div>
    </div>
    <div class="row">
        <div class="input">
        <div class="text">
           موقع
        </div>
        <div class="value">
            <input type="text" name="Location" id="Location"required>
        </div>
     </div>
    </div>
                <div class="row">
                <div class="input">
                    <div class="text">
                        ختيار المسؤول 
                    </div>
                    <div class="value">
                        <select name="EmployeeID" id="titleEmployees" required>
                        </select>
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
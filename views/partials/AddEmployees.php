<div class="box-items employes ">
      <div class="title">
        <h2>
            إضافة موظف جديد
        </h2>
        <samp>املأ بيانات الموظفين بدقة — الحقول التي تحمل علامة * إلزامية.</samp>
    </div>
    <form >
        <div class="grid">
            <div class="row">
                     <div class="input">
            <div class="text">
                اسم كامل 
            </div>
            <div class="value">
                <input type="text" name="FullName" id="">
            </div>
        </div>
    </div>
    <div class="row">
        <div class="input">
        <div class="text">
            ايميل 
        </div>
        <div class="value">
            <input type="email" name="Email" id="" placeholder="example@email.com" required>
        </div>
     </div>
    </div>
        <div class="row">
            <div class="input">
            <div class="text">
                 رقم الجوال
            </div>
            <div class="value">
                    <input type="tel" name="Phone" placeholder="+01xxxxxxxxx" required>
            </div>
            </div>
        </div>
            <div class="row">
                <div class="input">
                    <div class="text">
                   تاريخ التعيين
                </div>
                <div class="value">
                    <input type="date" name="HireDate" id="">
                </div>
                </div>
            </div>
           
            <div class="row">
                <div class="input">
                    <div class="text">
                       مكان التعيين في الوظائف
                    </div>
                    <div class="value">
                        <select name="WarehouseID" id="ware">
                            <option value=""> </option>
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
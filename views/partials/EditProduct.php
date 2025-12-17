<div class="box-items" id="EditProduct">
    <div class="title">
        <h2>
            تعديل منتج 
        </h2>
        <samp>املأ بيانات المنتج بدقة — الحقول التي تحمل علامة * إلزامية.</samp>
    </div>
    <form  id="FormDataEdit">
        <div class="grid">
            <div class="row">
                <div class="input">
                    <div class="text">
                        اسم المنتج *
                    </div>
                    <div class="value">
                        <input type="text" name="ProductName" id="ProductName" required >
                    </div>
                </div>
                <div class="input">
                    <div class="text">
                       رمز SKU
                    </div>
                    <div class="value">
                        <input type="text" name="code" id="code" placeholder="مثال: SKU-00123" >
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="input">
                    <div class="text">
                       السعر *
                    </div>
                    <div class="value">
                        <input type="number" name="UnitPrice" id="UnitPrice" min="0" step="0.01" placeholder="0.00" required >
                    </div>
            </div>
            <div class="input">
                <div class="text">
                     
                    </div>
                <div class="value">
                    <select name="currency" >
                        <option value="EG">EG</option>
                         <option value="USE">USE</option>
                        
                    </select>
                </div>
            </div>
            <div class="input">
             <div class="text">
                      سعر مقترح / قبل الخصم
                    </div>
                    <div class="value">
                        <input type="number" name="comparePrice" id="comparePrice"  min="0" step="0.01" placeholder="0.00" >
                    </div>
            </div>
        </div>
         <div class="row">
                <div class="input">
                    <div class="text">
                       المخزون (الكمية)
                    </div>
                    <div class="value">
                        <input name="QuantityPerUnit" id="QuantityPerUnit" type="number" min="0" step="1" value="0">
                    </div>
                </div>
                <div class="input">
                    <div class="text">
                     القسم
                    </div>
                    <div class="value">
                        <select name="Category" id="CategoryID">
                        <option value="EG">EG</option>
                         <option value="USE">EG</option>
                        
                    </select>
                    </div>
                </div>

            </div>
            <div class="row">
                <div class="input">
                    <div class="text">
                     المورد
                    </div>
                    <div class="value">
                        <select name="Supplier" id="SupplierID">
                        <option value="EG">EG</option>
                         <option value="USE">EG</option>
                        
                    </select>
                    </div>
                </div>
            </div>
            <div class="row-text">
                <textarea name="description"  id="description" rows="10">

                </textarea>
            </div>
                 <div class="button">
            <button class="btn " type="submit" >
                حفظ
            </button>
            <button class="btn"  id="Edit-Close" type="button">
                غلاق
            </button>
        </div>
        </div>
   
    </form>
</div>

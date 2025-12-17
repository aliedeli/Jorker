<div class="box-order" id="box-order">
    <h2>أوامر جديدة </h2>
    <div class="form">
        <div class="row">
             <div class="input">
            <div class="text">
                رقم الطلب
            </div>
            <div class="value">
                <input type="text" name="" id="OrderID" disabled placeholder="Order ID">
            </div>
        </div>

        </div>
        <div class="row">
             <div class="input">
            <div class="text">
                اسم العملاء 
            </div>
            <div class="value">
                <input type="text" name="" id="Customer" placeholder="Customer ID">
                <div class="list-items" >
                    <ul id="list-Customers">
                        
                    </ul>
                </div>
                </div>
            </div>
        </div>
        <div class="row">
        <div class="input">
                    <div class="text">
                     اسم المنتج
                    </div>
                    <div class="value">
                        <input type="text" name="" id="ProductName" placeholder="Product Name">

       <div class="list-items" >
                    <ul id="list-Products">
                        
                    </ul>

                </div>
                </div>
        </div>
        </div>
        <div class="row">
             <div class="input">
            <div class="text">
                كمية المنتج
            </div>
            <div class="value">
                <input type="number" name="" id="Quantity" placeholder="ادخل الكمية المطلوبة">
            </div>
              
    </div>
    <div class="input">
            <div class="text">
                سعر المنتج
            </div>
            <div class="value">
                <input type="number" name="" id="Price" placeholder="Price">
            </div>
    </div>
    </div>

 <div class="button" id="button">
    <button type="button" id="close-order" class="cancel "> غلاق</button>

</div>
    </div>
                <div class="table-container">
                   <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>اسم منتج </th>
                        <th> العداد  </th>
                        <th>سعر</th>
                        <th>جمالى </th>
                        <th>إجراءات </th>
                    </tr>
                    </thead>
                    <tbody id="OrderDetailTbody" >

                    </tbody>
                </table>
                    <div class="pagination">
                        <button type="button" id="nextDet">Next</button>
                         <span id="page-info-items">Page 1 of 10</span>
                        <button type="button" id="prevDet">Prev</button>
                    </div>
                </div>

</div>
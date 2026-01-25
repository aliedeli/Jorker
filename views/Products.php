<?php
Session()->start();
  if(Session()->UserID ) 
  {

   Session()->out();
    
  }else{
   header('Location: /login');
  }

?>

<div class="container">
    <?php include view_path(). '/partials/AddProduct.php' ?>
    <?php include view_path(). '/partials/EditProduct.php' ?>
            <div class="main">
                    <div class="search items">
                        <div class="input">
                            <div class="icon">
                                <i class="fa-solid fa-magnifying-glass"></i>
                            </div>
                            <div class="value">
                                <input type="text" name="search" id="in-search"></input>
                            </div>
                             <div class="select-cat-box">
                        <select name="Cat" id="select-cat">
                            <option value="">All Categories</option>
                            <option value="1">Category 1</option>
                            <option value="2">Category 2</option>
                            <option value="3">Category 3</option>
                         
                        </select>
                </div>
                        </div>
                </div>
                <div class="box-button">
                    <button type="button" id="addProducts" class="buuton">AddProducts</button>

                </div>

            </div>
                <div class="table-container">
                   <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>اسم منتج</th>
                        <th> العداد </th>
                        <th>سعر</th>
                        
                        <th>إجراءات </th>
                    </tr>
                    </thead>
                    <tbody id="tbody">
                    <tr>
                        <td>علي عادل</td>
                        <td>ali@example.com</td>
                        <td>مدير المبيعات</td>
                        <td class="status-active">نشط</td>
                        <td>
                        <button class="btn btn-edit">تعديل</button>
                        <button class="btn btn-delete">حذف</button>
                        </td>
                    </tr>
                    <tr>
                        <td>سارة محمد</td>
                        <td>sara@example.com</td>
                        <td>محاسبة</td>
                        <td class="status-inactive">غير نشط</td>
                        <td>
                        <button class="btn btn-edit">تعديل</button>
                        <button class="btn btn-delete">حذف</button>
                        </td>
                    </tr>
                    </tbody>
                </table>
                    <div class="pagination">
                        <button type="button" id="next">Next</button>
                         <span id="page-info">Page 1 of 10</span>
                        <button type="button" id="prev">Prev</button>
                    </div>
                </div>

        </div>
        <script type="module" src="js/Products.js"></script>
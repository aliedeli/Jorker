import {FormSendData , message ,paginationView as View } from './main.js'
const FormData=document.getElementById('FormData')
const Category=document.getElementById('Category')
const Supplier=document.getElementById('Supplier')
const Box_produtct=document.getElementById('produtct')
const EditProduct=document.getElementById('EditProduct')
const btnAddProducts=document.getElementById('addProducts')
const btnClose=document.getElementById('Close')
const btnEditClose=document.getElementById('Edit-Close')
const Tbody=document.getElementById('tbody')
const  in_search=document.getElementById('in-search')
const select_cat=document.getElementById('select-cat')
const  items={
    Category:select_cat.value
    
}

	FormSendData('cat','write').then(data=>{
       
       if(Array.isArray(data) && data.length > 0)
    {
       select_cat.innerHTML=''
        let option=document.createElement('option')
            option.value='all'
            option.innerHTML='جميع التصنيفات'
            select_cat.appendChild(option)
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.CatID
                option.innerHTML=e.CatName
					
                select_cat.appendChild(option)
        }
        )
    }
    })

select_cat.addEventListener('change',e=>{
    
    if(e.target.value !='')
    {
        items.Category=e.target.value
        FormSendData('items','filter',[{
            catID:e.target.value
        }]).then(data=>{
            
    if(Array.isArray(data))
    {
        Tbody.innerHTML=''
        data.forEach((e,i)=>{
            let items=new pagination(e,i)
                items.array=data
                items.hasNext=document.getElementById('next')
                items.hasPrev=document.getElementById('prev')
                items.body=Tbody
                items.itemsPage=8
                items.pageinfo=document.getElementById('page-info')
                items.button()
                items.displayPage()
        })
    }
        })
    }else{
        getdata()
    }
})


 getdata()

function getdata()
{
FormSendData('items','write').then(data=>{
    if(Array.isArray(data))
    {
        Tbody.innerHTML=''
        data.forEach((e,i)=>{

            let items=new pagination(e,i)
                items.array=data
                items.hasNext=document.getElementById('next')
                items.hasPrev=document.getElementById('prev')
                items.body=Tbody
                items.itemsPage=10
                items.pageinfo=document.getElementById('page-info')
                items.button()
                items.displayPage()
        })
    }else{
      
    }
})
}

btnAddProducts.addEventListener('click',()=>{

        if(Box_produtct.classList.contains('active'))
        {
            Box_produtct.classList.remove('active')
        }else{
            Box_produtct.classList.add('active')
        }
})

btnClose.addEventListener('click',()=>{

        if(Box_produtct.classList.contains('active'))
        {
            Box_produtct.classList.remove('active')
        }else{
            Box_produtct.classList.add('active')
        }
})
FormData.addEventListener('submit',(e)=>{
    e.preventDefault()
   FormSendData('items','insert','',FormData).then(data=>{
       if(data.success)
       {
            FormData.querySelectorAll('input').forEach(e=>e.value='')
            getdata()
                 message.classList.add('success')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('success')  
                            
                         } ,1000)
       }else{
         message.classList.add('warning')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
       }
   })
})
in_search.addEventListener('input',e=>{
    if(e.target.value !='')
    {
        if(items.Category =='all'){
                        FormSendData('items','getone',[{
            ProductName:e.target.value
            
        }]).then(data=>{
    if(Array.isArray(data))
    {
        Tbody.innerHTML=''
        data.forEach((e,i)=>{
            let items=new pagination(e,i)
                items.array=data
                items.hasNext=document.getElementById('next')
                items.hasPrev=document.getElementById('prev')
                items.body=Tbody
                items.itemsPage=8
                items.pageinfo=document.getElementById('page-info')
                items.button()
                items.displayPage()
        })
    }
        })
        }else{
        FormSendData('items','search',[{
            ProductName:e.target.value
            ,Category:items.Category
            
        }]).then(data=>{
    if(Array.isArray(data))
    {
        Tbody.innerHTML=''
        data.forEach((e,i)=>{
            let items=new pagination(e,i)
                items.array=data
                items.hasNext=document.getElementById('next')
                items.hasPrev=document.getElementById('prev')
                items.body=Tbody
                items.itemsPage=8
                items.pageinfo=document.getElementById('page-info')
                items.button()
                items.displayPage()
        })
    }
        })
        }

    }else{
        getdata()
    }
})
FormSendData('supplier','write').then(data=>{
   
    if(data.success)
    {
         message.classList.add('warning')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
    }else{
              Supplier.innerHTML='';
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.SupplierID
                option.textContent=e.SupplierName
                Supplier.appendChild(option)
        })
    }
   
})
FormSendData('cat','write').then(data=>{

   if(data.success)
    {
         message.classList.add('warning')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
    }else
    {
        Category.innerHTML='';
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.CatID
                option.textContent=e.CatName
                Category.appendChild(option)
        })
    }
})

class pagination extends View
{
    

    set(data,index)
    {
        let a=new Produtct(data,index)
            a.innerHTML()
    }
}
 
class Produtct
{
    constructor(data,index)
    {
        this.ProductID=data.ProductID
        this.ProductName=data.ProductName
        this.UnitPrice=data.UnitPrice
        this.QuantityPerUnit=data.QuantityPerUnit
        this.comparePrice=data.comparePrice
        this.currency=data.currency
        this.code=data.code
        this.description=data.description
        this.SupplierID=data.SupplierID
        this.CreatedAt=data.CreatedAt
        this.CatID=data.CatID
        this.index=index
    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
            <td>${++this.index}</td>
            <td> ${this.ProductName}</td>
             <td> ${this.QuantityPerUnit}</td>
              <td> ${this.UnitPrice}</td>
            `
        let td=document.createElement('td')
		let btnEdit=document.createElement('button')
			btnEdit.type='button'
			btnEdit.classList='btn btn-edit'
			btnEdit.innerHTML='تعديل'
			btnEdit.style.marginLeft='1.5px'
		let btndele=document.createElement('button')
			btndele.type='button'
			btndele.classList='btn btn-delete'
			btndele.innerHTML='حذف'
			td.style.gap='10px'
		td.appendChild(btnEdit)
		td.appendChild(btndele)
		tr.appendChild(td)
        Tbody.appendChild(tr)
        btnEdit.addEventListener('click',()=>this.update(this))
        btndele.addEventListener('click',()=> this.dele(this))


    }
    update()
    {
       
       EditProduct.classList.add('active')
        document.getElementById('ProductName').value=this.ProductName
        document.getElementById('code').value=this.code
      let UnitPrice =  document.getElementById('UnitPrice')
      let comparePrice =  document.getElementById('comparePrice')
        document.getElementById('QuantityPerUnit').value=this.QuantityPerUnit
        document.getElementById('description').value=this.description
        let FormDataEdit=document.getElementById('FormDataEdit')
        let SupplierID=document.getElementById('SupplierID')
        let CategoryID=document.getElementById('CategoryID')
        FormSendData('supplier','write').then(data=>{
            SupplierID.innerHTML='';
            data.forEach(e=>{
                let option=document.createElement('option')
                    if(this.SupplierID == e.SupplierID)
                    {
                        option.setAttribute('select',true)
                    }
                      option.value=e.SupplierID
                option.textContent=e.SupplierName
                SupplierID.appendChild(option)
            })
        })
         FormSendData('cat','write').then(data=>{
            CategoryID.innerHTML='';
            data.forEach(e=>{
                let option=document.createElement('option')
                    if(this.CatID == e.CatID)
                    {
                        option.setAttribute('select',true)
                    }
                option.value=e.CatID
                option.textContent=e.CatName
                CategoryID.appendChild(option)
            })
        })
        UnitPrice.value= Math.round( this.UnitPrice)
        comparePrice.value= Math.round( this.comparePrice)
        FormDataEdit.addEventListener('submit',e=>{
            e.preventDefault()
            FormSendData('items','update',[{
                ProductID:this.ProductID
            }],FormDataEdit).then(data=>{
                 if(data.success)
       {
            FormDataEdit.querySelectorAll('input').forEach(e=>e.value='')
                 message.classList.add('success')
                    getdata()
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('success')  
                            
                         } ,1000)
       }else{
         message.classList.add('warning')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
       }
            })
        })

        btnEditClose.addEventListener('click',()=>{
            EditProduct.classList.remove('active')     
        })

    }
    dele()
    {
        FormSendData('items','delete',[{
            ProductID:this.ProductID
        }]).then(data=>{
            if(data.success)
                        {
                    message.classList.add('success')
                    getdata()
                                    message.innerHTML='<span>'+ data.message +'</span>'
                                    setTimeout(()=>{
                                        message.classList.remove('success')  
                                        
                                    } ,1000)
                }else{
                    message.classList.add('warning')
                                    message.innerHTML='<span>'+ data.message +'</span>'
                                    setTimeout(()=>{
                                        message.classList.remove('warning')  
                                        
                                    } ,1000)
                }
        })
    }
}


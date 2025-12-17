import {FormSendData , message ,paginationView as View } from './main.js'
const Tbody=document.getElementById('tbody')
const FormData=document.getElementById('FormData')
const btnClose=document.getElementById('Close')
const boxAdd=document.getElementById('Supplier')
const btnOpne=document.getElementById('addSupplier')
const in_search=document.getElementById('in-search')

FormData.addEventListener('submit',(e)=>{
    e.preventDefault()
    FormSendData('supplier','insert',null,FormData).then(data=>{
            if(data.success)
              {
                   FormData.querySelectorAll('input').forEach(e=>e.value='')
                   getData()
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

btnOpne.addEventListener('click',()=>{
    if(boxAdd.classList.contains('active'))
    {
        boxAdd.classList.remove('active')
    }else{
          boxAdd.classList.add('active')
    }
})
btnClose.addEventListener('click',()=>{
    if(boxAdd.classList.contains('active'))
    {
        boxAdd.classList.remove('active')
    }else{
          boxAdd.classList.add('active')
    }
})



in_search.addEventListener('input',e=>{
    if(e.target.value !='')
    {
        FormSendData('supplier','search',[{
            SupplierName:e.target.value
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
        getData()
    }
})





getData()
function getData()
{

FormSendData('supplier','write').then(data=>{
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



class pagination extends View
{
    

    set(data,index)
    {
        let a=new Supplier(data,++index)
            a.innerHTML()
    }
}

class Supplier
{
    constructor(data,index)
    {
        this.SupplierID=data.SupplierID
        this.SupplierName=data.SupplierName
        this.Phone=data.Phone
        this.Email=data.Email
        this.Address=data.Address
        this.City=data.City
        this.CreatedAt=data.CreatedAt
        this.index=index

    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
                <td> ${this.index}</>
                <td> ${this.SupplierName}</>
                <td> ${this.Email}</>
                <td> ${this.Address}</>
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
        
        console.log(this)
     let div=document.createElement('div')
        div.className='box-Supplier active';
        div.innerHTML=`
             <h3> المورد</h3>
<form class="supplier-form" id="FormSupplierEdit">
  
  <div class="input">
    <div class="text">
   الاسم الكامل
    </div>
    <div class="value">
        <input type="text" name="SupplierName" value="${this.SupplierName}"></input>
    </div>
  </div>
   <div class="input">
    <div class="text">
    البريد الإلكتروني

    </div>
    <div class="value">
            <input type="email" name="email"  placeholder="example@email.com" value='${this.Email}' required>
    </div>
  </div>

 <div class="input">
    <div class="text"> 
      رقم الجوال
    </div>
    <div class="value">
            <input type="tel" name="Phone" placeholder="+01xxxxxxxxx" value='${this.Phone}' required>
    </div>
  </div>
  <div class="input">
    <div class="text"> 
    المدينة 
    </div>
    <div class="value">
            <input type="text" name="city" value='${this.City}' >
    </div>
  </div>
 <div class="input">
    <div class="text"> 
    العوان 
    </div>
    <div class="value">
            <input type="text" name="address" value='${this.Address}'  >
    </div>
  </div>
  
<div class="button">
      <button class="btn EditClose"  type="button"> غلاق </button>
    <button class="btn " type="submit">إرسال </button>
</div>


        </form>
        `
     let FormDataEdit=div.querySelector('form')
    let btnClose=FormDataEdit.querySelector('form .button .EditClose')
     boxAdd.parentElement.append(div)
        FormDataEdit.addEventListener('submit',e=>{
            e.preventDefault()
            FormSendData('supplier','update',[{
       SupplierID:this.SupplierID
    }],FormDataEdit).then(data=>{
                  if(data.success)
              {
                   FormData.querySelectorAll('input').forEach(e=>e.value='')
                   getData()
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
        btnClose.addEventListener('click',()=>{
            div.remove()
        })

    }
    dele()
    {
    FormSendData('supplier','delete',[{
       SupplierID:this.SupplierID
    }]).then(data=>{
        if(data.success)
              {
                   FormData.querySelectorAll('input').forEach(e=>e.value='')
                   getData()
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
    }
}

import {FormSendData , message ,paginationView as View } from './main.js'
const Tbody=document.getElementById('tbody')
const in_search=document.getElementById('in-search')
const btnAddCutomers=document.getElementById('AddCutomers')
const FormDataCust=document.getElementById('FormDataCust')
const btnClose =document.getElementById('Close')
const boxCust=document.getElementById('Cust')


 
 getdata()
function getdata()
{
    FormSendData('cust','only').then(data=>{
         if(Array.isArray(data))
    {
        Tbody.innerHTML=''
        data.forEach((e,i)=>{
            console.log(i)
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
    }
    })
}
btnAddCutomers.addEventListener('click',()=>{

        if(boxCust.classList.contains('active'))
        {
            boxCust.classList.remove('active')
        }else{
            boxCust.classList.add('active')
        }
})

btnClose.addEventListener('click',()=>{

        if(boxCust.classList.contains('active'))
        {
            boxCust.classList.remove('active')
        }else{
            boxCust.classList.add('active')
        }
})

FormDataCust.addEventListener('submit',e=>{
    e.preventDefault()
    FormSendData('cust','insert',null,FormDataCust).then(data=>{
    if(data.success)
          {
               FormDataCust.querySelectorAll('input').forEach(e=>e.value='')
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
        FormSendData('cust','search',[{
            CustomerName:e.target.value
        }]).then(data=>{
    if(Array.isArray(data) && data.length > 0)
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
    }else{
         message.classList.add('warning')
                                  message.innerHTML='<span>'+'لا توجد بيانات' +'</span>'
                                  setTimeout(()=>{
                                      message.classList.remove('warning')  
                                      
                                   } ,1000)
            getdata()
    }
        })
    }else{
         message.classList.add('warning')
                                  message.innerHTML='<span>'+'لا توجد بيانات' +'</span>'
                                  setTimeout(()=>{
                                      message.classList.remove('warning')  
                                      
                                   } ,1000)
        getdata()
    }
})
class pagination extends View
{
    
    set(data,index)
    {
        let a=new Customers(data,++index)
            a.innerHTML()
    }
}


class Customers
{
    constructor(data,index)
    {
        this.CustomerID=data.CustomerID
        this.CustomerName=data.CustomerName
        this.Email=data.Email
        this.Phone=data.Phone
        this.Address=data.Address
        this.City=data.City
        this.index=index

    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
            <td>${ this.index}</td>
            <td>${this.CustomerName}</td>
            <td>${this.Email}</td>
            <td>${this.Address}</td>
            <td>${this.Phone}</td>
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
    btnEdit.addEventListener('click',e=>this.update(this))
    btndele.addEventListener('click',e=>this.dele(this))
    }
    update()
    {
      let div=document.createElement('div')
        div.className='box-cust active '
        div.innerHTML=`
            <h2> العملاء</h2>
    <form action="" id="FormDataCust">
        <div class="input">
            <div class="text">
                اسم عملاء
            </div>
            <div class="value">
                <input type="text" name="CustomerName" value="${this.CustomerName}" >
            </div>
        </div>
         <div class="input">
            <div class="text">
               البريد الإلكتروني
            </div>
            <div class="value">
                <input type="email" name="Email" placeholder="example@email.com" value="${this.Email}" required>
            </div>
        </div>
        <div class="input">
            <div class="text">
             الهاتف
            </div>
            <div class="value">
                <input type="tel" name="Phone" placeholder="+01xxxxxxxx" value="${this.Phone}">
            </div>
        </div>
        <div class="input">
            <div class="text">
             عنوان
            </div>
            <div class="value">
                <input type="text" name="Address" value="${this.Address}">
            </div>
        </div>
         <div class="input">
            <div class="text">
             مدينة
            </div>
            <div class="value">
                <input type="text" name="City" value="${this.City}" >
            </div>
        </div>
        <div class="button">
            <button class="btn Close"   type="button">
                غلاق
            </button>
            <button class="btn " type="submit" >
                خفظ
            </button>
        </div>
    </form>
        `
    boxCust.parentElement.appendChild(div)
    let FormData=div.querySelector('form')
    let btnCloseE=div.querySelector('.Close')
    btnCloseE.addEventListener('click',e=>{div.remove()})
        FormData.addEventListener('submit',e=>{
            e.preventDefault()
            FormSendData('cust','update',[{
               CustomerID:this.CustomerID
            }],FormData).then(data=>{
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

    }
    dele()
    {
       FormSendData('cust','delete',[{
         CustomerID:this.CustomerID
       }]).then(data=>{
         if(data.success)
            {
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
    }
}
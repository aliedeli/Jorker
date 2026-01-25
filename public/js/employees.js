import {FormSendData , message ,paginationView as View } from './main.js'
const insearch=document.getElementById('in-search')
const btnAddEmpoyees=document.getElementById('addEmpoyees')
const Tbody=document.getElementById('tbody')
const Boxemployes=document.querySelector('.employes')
const FromData=Boxemployes.querySelector('form')
const btnCloes=document.getElementById('Cloes')
const selectWare=document.getElementById('ware')
const inSearch=document.getElementById('in-search')


btnAddEmpoyees.addEventListener('click',e=>{
    if(Boxemployes.classList.contains('active'))
    {
        Boxemployes.classList.remove('active')
    }else{
         Boxemployes.classList.add('active')
         
    }
})
btnCloes.addEventListener('click',e=>{
        if(Boxemployes.classList.contains('active'))
    {
        Boxemployes.classList.remove('active')
    }else{
         Boxemployes.classList.add('active')
    }
})

getdata()
function getdata()
{
    FormSendData('employees','only').then(data=>{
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
FormSendData('ware','only').then(data=>{
    
    if(Array.isArray(data) && data.length > 0)
    {
        selectWare.innerHTML=''
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.WarehouseID
                option.innerHTML=e.WarehouseName
                selectWare.appendChild(option)
            
        })
    }
})
FromData.addEventListener('submit',e=>{
    e.preventDefault()
    FormSendData('employees','insert',null,FromData).then(data=>{
        if(data.success)
                 {
                      FromData.querySelectorAll('input').forEach(e=>e.value='')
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
inSearch.addEventListener('input',e=>{
    let search=e.target.value.trim()
    if(search !== '')
    {
        FormSendData('employees','search',[{FullName:search}]).then(data=>{
             if(Array.isArray(data) && data.length > 0)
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
class pagination extends View{

     set(data,index)
    {
        let a=new Employees(data,index)
            a.innerHTML()
    }
}

class Employees{
    constructor(data,index)
    {
        this.EmployeeID=data.EmployeeID
        this.Email=data.Email
        this.FullName=data.FullName
        this.HireDate=data.HireDate
        this.IsActive=data.IsActive
        this.Phone=data.Phone
        this.PositionID=data.PositionID
        this.WarehouseID=data.WarehouseID
        this.index=index

    }
    innerHTML()
    {
       let tr=document.createElement('tr')
            tr.innerHTML=`
            <td>${this.index}</td>
            <td>${this.FullName}</td>
            <td>${this.Email}</td>
            <td>${this.Phone}</td>
            <td> ${this.IsActive == true ? "<span class='status-active'>نشط</span>" : "<span class='status-inactive'> غير نشط</span>" } </td>
            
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
        btnEdit.addEventListener('click',e=>{this.update(this)})
        btndele.addEventListener('click',e=>{this.dele(this)})
    }
    update()
    {
       let boxEdit= Boxemployes.cloneNode(true)
       boxEdit.classList.add('active')
       boxEdit.querySelector('.title').innerHTML=`
       <h2>
            تعديل على بيانات   موظف 
        </h2>
               <samp>املأ بيانات الموظفين بدقة — الحقول التي تحمل علامة * إلزامية.</samp>
       `
    let from =boxEdit.querySelector('form')
    from.querySelector('[name="FullName"]').value=this.FullName
    from.querySelector('[name="Email"]').value=this.Email
    from.querySelector('[name="Phone"]').value=this.Phone
    from.querySelector('[name="HireDate"]').value=this.HireDate
    let select =from.querySelector('select')
        FormSendData('ware','only').then(data=>{
  
    if(Array.isArray(data) && data.length > 0)
    {
        select.innerHTML=''
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.WarehouseID
                option.innerHTML=e.WarehouseName
                if(e.WarehouseID == this.WarehouseID)
                {
                    option.selected=true
                }
                select.appendChild(option)
            
        })
    }
})

    let Cloes=from.querySelector('.Cloes')
     Boxemployes.parentElement.appendChild(boxEdit)
     from.addEventListener('submit',e=>{
        e.preventDefault()
         FormSendData('employees','update',[{EmployeeID:this.EmployeeID}],from).then(data=>{
        if(data.success)
                 {
                      FromData.querySelectorAll('input').forEach(e=>e.value='')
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
    Cloes.addEventListener('click',e=>{
        boxEdit.remove()
        })
    }
    dele()
    {
         FormSendData('employees','delete',[{EmployeeID:this.EmployeeID}],null).then(data=>{
             if(data.success)
                 {
                      FromData.querySelectorAll('input').forEach(e=>e.value='')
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

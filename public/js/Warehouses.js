import {FormSendData , message ,paginationView as View } from './main.js'
const Tbody=document.getElementById('tbody')
const btnClose=document.getElementById('Cloes')
const boxAdd=document.getElementById('Warehouse')
const btnOpne=document.getElementById('addWarehouse')
const FormData=boxAdd.querySelector('form')
const in_search=document.getElementById('in-search')
const titleEmployees=document.getElementById('titleEmployees')


btnOpne.addEventListener('click',()=>{
    boxAdd.classList.add('active')
})
btnClose.addEventListener('click',()=>{
    boxAdd.classList.remove('active')
})
FormSendData('employees','only').then(data=>{
    data.forEach(item=>{
        let option=document.createElement('option')
        option.value=item.EmployeeID
        option.textContent=item.FullName
        titleEmployees.appendChild(option)
    })
})
FormData.addEventListener('submit',(e)=>{
    e.preventDefault()
    FormSendData('ware','insert',null,FormData).then(data=>{
      
                if(data.success)
                  {
                       FormData.querySelectorAll('input').forEach(e=>e.value='')
                     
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
getData()
function getData()
{
    FormSendData('ware','only').then(data=>{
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
    })
}
class pagination extends View{
 set(data,index)
    {
         
        let a=new Warehouse(data,++index)
            a.innerHTML()
    }
}
class Warehouse{
    constructor(data,index)
    {
        this.WarehouseID=data.WarehouseID
        this.WarehouseName=data.WarehouseName
        this.Location=data.Location
        this.ManagerID=data.ManagerID
        this.FullName=data.FullName
        this.index=index
       
    }
    innerHTML()
    {
        let tr=document.createElement('tr')
        tr.innerHTML=`
            <td>${this.index}</td>
            <td>${this.WarehouseName}</td>
            <td>${this.Location}</td>
            <td>${this.FullName}</td>
        `
        let actionTd=document.createElement('td')
        let editBtn=document.createElement('button')
        editBtn.className='btn btn-edit'
        editBtn.innerHTML='<i class="fa fa-edit"></i>'
        editBtn.style.marginLeft='5px'
        let deleteBtn=document.createElement('button')
        deleteBtn.className='btn btn-delete'
        deleteBtn.innerHTML='<i class="fa fa-trash"></i>'


      
        actionTd.appendChild(editBtn)
        actionTd.appendChild(deleteBtn)
        tr.appendChild(actionTd)
        Tbody.appendChild(tr)
        editBtn.addEventListener('click',()=>{this.update()})
        deleteBtn.addEventListener('click',()=>{this.delete()})
    }
    update()
    {
       
        let boxEdit=boxAdd.cloneNode(true)

        boxEdit.id='editWarehouse'
        boxEdit.querySelector('h2').innerText='تعديل بيانات المستودع'
        let form=boxEdit.querySelector('form')
        form.WarehouseName.value=this.WarehouseName
        form.Location.value=this.Location
       
        FormSendData('employees','only').then(data=>{
            form.EmployeeID.innerHTML=''
    data.forEach(item=>{
        
       
        let option=document.createElement('option')
        option.value=item.EmployeeID
        option.textContent=item.FullName
        if(item.EmployeeID===this.ManagerID)
            {
                option.selected=true
            }
        form.EmployeeID.appendChild(option)
    })
})

        boxAdd.parentElement.appendChild(boxEdit)
        boxEdit.classList.add('active')
        let btnClose=boxEdit.querySelector('#Cloes')
        btnClose.addEventListener('click',()=>{
            boxEdit.classList.remove('active')
            boxEdit.remove()
        })
       
        form.addEventListener('submit',(e)=>{
            e.preventDefault()
            FormSendData('ware','update',[{
                WarehouseID:this.WarehouseID
            }],form).then(data=>{
                if(data.success)
                  {
                       form.querySelectorAll('input').forEach(e=>e.value='')
                          getData()
                            message.classList.add('success')
                                      message.innerHTML='<span>'+ data.message +'</span>'
                                      setTimeout(()=>{  
                                            message.classList.remove('success')
                                        } ,1000)
                                       boxEdit.remove()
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
    delete()
    {
        if(confirm('هل تريد حذف هذا المستودع؟'))
        {
            FormSendData('ware','delete',[{
                WarehouseID:this.WarehouseID
            }]).then(data=>{
                if(data.success)
                {
                    getData()
                    message.classList.add('success')
                    message.innerHTML='<span>'+ data.message +'</span>'
                    setTimeout(()=>{  
                        message.classList.remove('success')
                    } ,1000)
                }
            })
        }
    }
}
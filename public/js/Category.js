import {FormSendData , message ,paginationView as View } from './main.js'
export const FormData=document.getElementById('FormData')
const BoxCat=document.getElementById('box-cat')
const box_cat_Edit=document.getElementById('box-cat-Edit')
const btnAddCat=document.getElementById('addCategory')
const btnClose= document.getElementById('Close')
const in_search=document.getElementById('in-search')
const Tbody=document.getElementById('tbody')

btnAddCat.addEventListener('click',()=>{
    if(BoxCat.classList.contains('active'))
    {
        BoxCat.classList.remove('active')
    }else{
        BoxCat.classList.add('active')
    }
})

btnClose.addEventListener('click',()=>{
    BoxCat.classList.remove('active')
})

FormData.addEventListener('submit',(e)=>{
    e.preventDefault()
FormSendData('cat','insert',null,FormData).then(data=>{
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
in_search.addEventListener('input',e=>{
   
    if(e.target.value !='')
    {
        FormSendData('cat','search',[{
            name:e.target.value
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
        getData()
         message.classList.add('warning')
                                  message.innerHTML='<span>'+'لا توجد بيانات' +'</span>'
                                  setTimeout(()=>{
                                      message.classList.remove('warning')  
                                      
                                   } ,1000)
    }
        })
    }else{
         message.classList.add('warning')
                                  message.innerHTML='<span>'+'لا توجد بيانات' +'</span>'
                                  setTimeout(()=>{
                                      message.classList.remove('warning')  
                                      
                                   } ,1000)
        getData()
    }
})


 getData()
 function getData()
{
    FormSendData('cat','write').then(data=>{
        data.forEach((e,i) => {
            let items=new pagination(e,i)
                items.array=data
                items.hasNext=document.getElementById('next')
                items.hasPrev=document.getElementById('prev')
                items.body=Tbody
                items.itemsPage=8
                items.pageinfo=document.getElementById('page-info')
                items.button()
                items.displayPage()
            
        });

        
    })
}
class pagination extends View
{
    

    set(data,index)
    {
        let a=new Category(data,index)
            a.innerHTML()
    }
}
class Category{
    constructor(data,index)
    {
        this.CatID=data.CatID
        this.CatName=data.CatName
        this.index=index
    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
                <td>${++this.index}</td>
                <td>${this.CatName}</td>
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
        btndele.addEventListener('click',()=>this.dele(this))
    }
    update()
    {
       box_cat_Edit.classList.add('active')
       let Form=box_cat_Edit.querySelector('form')
       let btnC=document.getElementById('Edit-Close')
        Form.querySelector('input').value=this.CatName
           btnC.addEventListener('click',()=>{
                 box_cat_Edit.classList.remove('active')
            }) 
        Form.addEventListener('submit',(e)=>{
            e.preventDefault()
            FormSendData('cat','update',[{
                CatID :this.CatID
            }],Form).then(data=>{
               
                  if(data.success)
          {
               Form.querySelectorAll('input').forEach(e=>e.value='')
                 box_cat_Edit.classList.remove('active')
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
    }
    dele()
    {
        FormSendData('cat','delete',[{
            CatID:this.CatID
        }]).then(data=>{
              if(data.success)
          {
              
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
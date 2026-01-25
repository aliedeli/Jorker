import {FormSendData , message ,paginationView as View,primaryID ,maskFunction } from './main.js'
const Tbody=document.getElementById('tbody')
const OrderDetailTbody=document.getElementById('OrderDetailTbody')
const in_search=document.getElementById('in-search')
const intOrderID=document.getElementById('OrderID')
const intCustomer=document.getElementById('Customer')
const listCustomers=document.getElementById('list-Customers')
const listProducts=document.getElementById('list-Products')
const intProduct=document.getElementById('ProductName')
const inQuantity=document.getElementById('Quantity')
const intPrice=document.getElementById('Price')
const btnaddOrdes=document.getElementById('addOrdes')
const boxBtnAddItem=document.getElementById('button')
const boxOrder=document.getElementById('box-order')
const btnCloseOrder=document.getElementById('close-order')
btnCloseOrder.addEventListener('click',e=>{
    boxOrder.classList.remove('active')
})
getdata()
function getdata()
{
    FormSendData('orders','only').then(data=>{
        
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
in_search.addEventListener('input',e=>{

    if(e.target.value !='')
    {
        FormSendData('cust','search',[{
            CustomerName:maskFunction(e.target.value)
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
        let a=new Orders(data,++index)
            a.innerHTML()
    }
}
class paginationOrderDetails extends View
{
    
    set(data,index)
    {
        let a=new OrderDetails(data,++index)
            a.innerHTML()
    }
}
let setOrder={
    OrderID:null,
    CustomerID:null,
    EmployeeID:null,
    OrderDate:null,
    Status:null,
    ShippingAddress:null,
    TotalAmount:0,
    items:[]
}
intCustomer.addEventListener('click',e=>{
    FormSendData('cust','only').then(data=>{
        listCustomers.innerHTML=''
        if(Array.isArray(data))
        {
            listCustomers.parentElement.classList.add('active')
            data.forEach((e,i)=>{
                let a=new Customers(e,++i)
                    a.innerHTML()
            })
        }
    })
})
intOrderID.addEventListener('input',e=>{
    
    if(e.target.value !='')
    {
    FormSendData('orders','getOrderID').then(data=>{
        console.log(data[0].OrderID)
        if(Array.isArray(data) && data.length >0 && data[0].OrderID != null  )
        {
            console.log(data)
            setOrder.OrderID= parseInt(data[0].OrderID) 
            e.value=parseInt(data[0].OrderID) 
            getOrderDetails(parseInt(data[0].OrderID) )
        }
    })
    }
})

function getOrderID()
{
    FormSendData('orders','getOrderID').then(data=>{
        if(Array.isArray(data) && data.length >0 && data[0].OrderID != null)
        {
            setOrder.OrderID= parseInt(data[0].OrderID) +1
           intOrderID.value=parseInt(data[0].OrderID) +1
            getOrderDetails(parseInt(data[0].OrderID) +1)
        }else{
            setOrder.OrderID= 1
            intOrderID.value=1
            getOrderDetails(1)
        }
    })
}

btnaddOrdes.addEventListener('click',e=>{
    boxOrder.classList.toggle('active')
    intCustomer.value=''
     getOrderID()
     
   
    
})

intCustomer.addEventListener('input',e=>{
    if(e.target.value !=''){
            FormSendData('cust','search',[
                {
                    CustomerName:e.target.value
                }
            ]).then(data=>{
                
       
        if(Array.isArray(data) && data.length >0)
        {
             listCustomers.innerHTML=''
            data.forEach((e,i)=>{
                let a=new Customers(e,++i)
                    a.innerHTML()
            })
        }else{
            listCustomers.innerHTML=''
        FormSendData('cust','only').then(data=>{
        listCustomers.innerHTML=''
        if(Array.isArray(data))
        {
            listCustomers.parentElement.classList.add('active')
            data.forEach((e,i)=>{
                let a=new Customers(e,++i)
                    a.innerHTML()
            })
        }
    })
        }
    })
    }

})
intProduct.addEventListener('input',e=>{
    if(e.target.value !=''){
            FormSendData('items','search',[
                {
                    ProductName:e.target.value
                }
            ]).then(data=>{
                
       
        if(Array.isArray(data) && data.length >0)
        {
             listProducts.innerHTML=''
             listProducts.parentElement.classList.add('active')

            data.forEach((e,i)=>{
                let a=new Products(e,++i)
                    a.innerHTML()
            })
        }else{
            listProducts.innerHTML=''
        FormSendData('items','write').then(data=>{
      
        if(Array.isArray(data))
        {
             listProducts.innerHTML=''
             listProducts.parentElement.classList.add('active')

            data.forEach((e,i)=>{
                let a=new Products(e,++i)
                    a.innerHTML()
            })
        }
    })
        }
    })
    }

})
intProduct.addEventListener('click',e=>{
    FormSendData('items','write').then(data=>{
        listProducts.innerHTML=''
        if(Array.isArray(data))
        {
            listProducts.parentElement.classList.add('active')
            data.forEach((e,i)=>{
                let a=new Products(e,++i)
                    a.innerHTML()
            })
        }
    })
})
function getOrder(id)
{
    FormSendData('orders','GetOrder',[{
        OrderID:id
    }]).then(data=>{
      
      if(Array.isArray(data) && data.length >0)
      {
        intOrderID.value=data[0].OrderID
        intCustomer.value=data[0].CustomerName
        setOrder.OrderID=data[0].OrderID
        setOrder.CustomerID=data[0].CustomerID
        setOrder.ShippingAddress=data[0].ShippingAddress
        getOrderDetails(data[0].OrderID)
      }
    }
    )
}
function getOrderDetails(id)
{
  
    FormSendData('orders','getDetails',[{
        OrderID:id
    }]).then(data=>{
        console.log(data)
        if(Array.isArray(data) && data.length >0)
        {
            
            OrderDetailTbody.innerHTML=''
            data.forEach((e,i)=>{
              let items=new paginationOrderDetails(e,i)
                items.array=data    
                items.hasNext=document.getElementById('nextDet')
                items.hasPrev=document.getElementById('prevDet')
                items.body=OrderDetailTbody
                items.itemsPage=8
                items.pageinfo=document.getElementById('page-info-items')
                items.button()
                items.displayPage()
            })
        }else{
            OrderDetailTbody.innerHTML=''
        }
    })
}
intProduct.addEventListener('keypress',e=>{
    if(e.key==='Enter')
    {
        inQuantity.focus()
    }
})

let items={
    ProductID:null,
    ProductName:null,
    UnitPrice:0,
    Quantity:0,
    TotalPrice:0

}
class Customers{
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
        let li=document.createElement('li')
            li.innerHTML=`

                ${this.index }  ⟸  ${this.CustomerName} 
            `
         listCustomers.appendChild(li)

         li.addEventListener('click',e=>{
            listCustomers.parentElement.classList.remove('active')
            intCustomer.value=this.CustomerName
            setOrder.CustomerID=this.CustomerID
            setOrder.ShippingAddress=this.Address+', '+this.City
           
         })
    }
}

class Products{
    constructor(data,index)
    {
        this.ProductID=data.ProductID
        this.ProductName=data.ProductName
        this.UnitPrice=data.UnitPrice
        this.QuantityPerUnit=data.QuantityPerUnit
        this.comparePrice=data.comparePrice
        this.Quantity=0
        this.index=index
        this.items={
           OrderID:setOrder.OrderID,
           ProductID:0,
            Quantity:1,
            UnitPrice:0,
            Discount:0,
            TotalPrice:0
          
        }
         OrderDetailTbody.innerHTML=''
         getOrderDetails(setOrder.OrderID)
    }
    innerHTML()
    {
        let li=document.createElement('li')
            li.innerHTML=`
                ${this.index }  ⟸  ${this.ProductName}
            `
            listProducts.appendChild(li)
            li.addEventListener('click',e=>{
                listProducts.parentElement.classList.remove('active')
                intProduct.value=this.ProductName
                intPrice.value= parseInt( this.UnitPrice)
                inQuantity.value=1
                this.items.ProductID=this.ProductID
                this.items.UnitPrice=this.UnitPrice
                inQuantity.addEventListener('input',e=>{
                    this.items.Quantity= parseInt(e.target.value || 1 )
                    this.items.TotalPrice= parseInt( this.items.UnitPrice) * this.items.Quantity
                })
                getOrderDetails(setOrder.OrderID)

               this.buttonAdd()

            })


    }
    buttonAdd()
    {
        inQuantity.addEventListener('input',e=>{
            this.items.Quantity= parseInt(e.target.value || 1 )
            getOrderDetails(setOrder.OrderID)
        })
        if(this.items.Quantity ==0   )
        {
            this.items.Quantity=1
        }else{
            this.items.Quantity=this.items.Quantity
        }
        this.items.UnitPrice= parseInt( this.items.UnitPrice)

        let btnAdd=document.createElement('button')
        btnAdd.classList.add('btn')
            btnAdd.textContent='اضافة الطلب'
            btnAdd.addEventListener('click',e=>{
                this.items.ProductID=this.ProductID
                this.items.Quantity=this.items.Quantity
                this.items.UnitPrice=this.UnitPrice * this.Quantity 
                
             
                this.setOrderItem()
               btnAdd.remove()
            })
            if(boxBtnAddItem.children.length >1)
            {
                boxBtnAddItem.removeChild(boxBtnAddItem.lastChild)
            }
        boxBtnAddItem.appendChild(btnAdd)
    }
    setOrderItem()
    {
     
        
        setOrder.items=(JSON.stringify( this.items))
       
       FormSendData('orders','insert',[setOrder]).then(data=>{
        if(data.success)
        {
          
            inQuantity.value=''
            intProduct.value=''
            intPrice.value=''
            this.Quantity=1
                  message.classList.add('success')
                     getOrderDetails(setOrder.OrderID)
                     getdata()
                 message.innerHTML='<span>'+ data.message +'</span>'
                setTimeout(()=>{
                      message.classList.remove('success')  
                                        
                    } ,1000)
           
        }else{
                    message.classList.add('success')
                     getOrderDetails(setOrder.OrderID)
                 message.innerHTML='<span>'+ data.message +'</span>'
                setTimeout(()=>{
                      message.classList.remove('success')  
                                        
                    } ,1000)
        }
       })
      
    }


}

class Orders
{
    constructor(data,index)
    {
        this.OrderID=data.OrderID
        this.CustomerID=data.CustomerID
        this.EmployeeID=data.EmployeeID
        this.OrderDate=data.OrderDate
        this.CustomerName=data.CustomerName
        this.ShippingAddress=data.ShippingAddress
        this.TotalAmount=data.TotalAmount
        this.countOrder=data.countOrder
        this.Status=data.Status
        this.index=index
    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
            <td>${this.index}</td>
            <td>${this.CustomerName}</td>
            <td>${new Date(this.OrderDate).toUTCString()}</td>
            <td>${this.countOrder}</td>
            <td>${this.TotalAmount}</td>
        `
           let td=document.createElement('td')
		let btnEdit=document.createElement('button')
			btnEdit.type='button'
			btnEdit.classList='btn btn-edit'
			btnEdit.innerHTML='<i class="fa-regular fa-pen-to-square"></i>'
			btnEdit.style.marginLeft='1.5px'
		let btndele=document.createElement('button')
			btndele.type='button'
			btndele.classList='btn btn-delete'
			btndele.innerHTML='<i class="fa-solid fa-trash"></i>'
			btndele.style.marginLeft='1.5px'
            let btnReturns=document.createElement('button')
			btnReturns.type='button'
			btnReturns.classList='btn btn-delete'
			btnReturns.innerHTML='A6'
            btnReturns.style.marginLeft='1.5px'
            let td1=document.createElement('td')
            let select =document.createElement('select');
            let op=document.createElement('option')
                op.value= 'قيد المعالجة'
                op.textContent= 'قيد المعالجة' 
                
            let op2=document.createElement('option')
                op2.value= 'تم الرساله' 
                op2.textContent= 'تم الرساله'
			if(this.Status == 'قيد المعالجة')
            {
                op.setAttribute('selected',true)
            }else{
                op2.setAttribute('selected',true)
            }

        select.appendChild(op)
        select.appendChild(op2)
        td1.appendChild(select)
		td.appendChild(btnEdit)
        td.appendChild(btnReturns)
		td.appendChild(btndele)
       tr.appendChild(td1)
		tr.appendChild(td)
        Tbody.appendChild(tr)
        btnEdit.addEventListener('click',e=>{this.update(this)})
        btndele.addEventListener('click',e=>{this.delete(this)})
        btnReturns.addEventListener('click',e=>{window.open('/p?id='+this.OrderID)})
            select.addEventListener('change',e=>{this.StatusUp(e.target.value)})
    }
    StatusUp(data)
    {
        FormSendData('orders','update',[{
            OrderID:this.OrderID,
            Status:data,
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
    Returns()
    {
        FormSendData('return','order',[{
            OrderID:this.OrderID,
            reason:'Defective item'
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
    update()
    {
          boxOrder.classList.add('active')
          intCustomer.value=this.CustomerName
          intOrderID.value=this.OrderID
          setOrder.OrderID=this.OrderID
          setOrder.CustomerID=this.CustomerID
          setOrder.ShippingAddress=this.ShippingAddress
        getOrder(this.OrderID)

    }
    delete()
    {
       
        FormSendData('orders','delete',[{
            OrderID:this.OrderID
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

class OrderDetails
{
    constructor(data ,index)
    {
        this.OrderDetailID=data.OrderDetailID
        this.OrderID=data.OrderID
        this.ProductID=data.ProductID
        this.ProductName=data.ProductName
        this.Quantity=data.Quantity
        this.UnitPrice=data.UnitPrice
        this.TotalPrice=data.TotalPrice
        this.Discount=data.Discount
        this.value=this.Quantity
        this.index=index

    }
    innerHTML()
    {
        let tr=document.createElement('tr')
            tr.innerHTML=`
            <td>${this.index}</td>
            <td>${this.ProductName}</td>
            <td><input type='number' value='${this.Quantity}' id='qty'> </td>
            <td>${this.UnitPrice}</td>
            <td>${this.TotalPrice}</td>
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
             let btnReturns=document.createElement('button')
			btnReturns.type='button'
			btnReturns.classList='btn btn-delete'
			btnReturns.innerHTML='مرتجع'
			btnReturns.style.marginLeft='1.5px'
		td.appendChild(btnEdit)
        td.appendChild(btnReturns)
		td.appendChild(btndele)

		tr.appendChild(td)
        Tbody.appendChild(tr)
        btnEdit.addEventListener('click',e=>{this.updateQuantity(this)})
        btndele.addEventListener('click',e=>{this.delete(this)})
        btnReturns.addEventListener('click',e=>{this.Returns(this)})
        OrderDetailTbody.appendChild(tr)
        let inqty=tr.querySelector('#qty')
        inqty.addEventListener('input',e=>{
        this.Quantity= parseInt(e.target.value || '1' )
        })
    }
    Returns()
    {
        FormSendData('return','retunItems',[{
            OrderID:this.OrderID,
            ProductID:this.ProductID,
            Quantity:this.Quantity,
            reason:'Defective item'
        }]).then(data=>{
            if(data.success)
            {
                this.Quantity = (this.value - this.Quantity )
                console.log(this.Quantity)
                   message.classList.add('success')
                   this.updateQuantity()
                        getOrderDetails(setOrder.OrderID)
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
    updateQuantity()
    {
        FormSendData('orders','updateQuantity',[{
             OrderDetailID:this.OrderDetailID,
            items: JSON.stringify({   
            Quantity:this.Quantity,
            UnitPrice:this.UnitPrice,
            TotalPrice:this.UnitPrice * this.Quantity
            
            
            })
        }]).then(data=>{
          
            if(data.success)
            {
                getOrderDetails(setOrder.OrderID)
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
                    }
    ,1000)
            }

        })
    }
    delete()
    {
        FormSendData('orders','deleteItem',[{
            items:
            JSON.stringify({
                 OrderDetailID:this.OrderDetailID
            })
           
        }]).then(data=>{
            if(data.success)
            {
                message.classList.add('success')
                        getOrderDetails(setOrder.OrderID)
                    message.innerHTML='<span>'+ data.message +'</span>'
                     setTimeout(()=>{   

                            message.classList.remove('success')
                        } ,1000)
            }else{
                    message.classList.add('warning')
                     
                 message.innerHTML='<span>'+ data.message +'</span>'
                setTimeout(()=>{
                      message.classList.remove('warning')       
                    }
    ,1000)
            }
        })
    }
}

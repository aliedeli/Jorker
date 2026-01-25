import { FormSendData ,message   } from './main.js';
const Tbody=document.getElementById('tbody')
const boxUsers=document.getElementById('addUsersBox');
const btnAddUsers=document.getElementById('addUsers');
const FormData=boxUsers.querySelector('form');
const username=document.getElementById('username');
const textUsername=document.getElementById('text-username');
const btnClose=document.getElementById('Cloes');
const selectEmployees=document.getElementById('titleEmployees');
btnClose.addEventListener('click',()=>{
	boxUsers.classList.remove('active')
})
btnAddUsers.addEventListener('click',()=>{
	boxUsers.classList.add('active')
	getUser()
})
username.addEventListener('focusin',()=>{
	textUsername.style.color='black'
	textUsername.innerHTML='يجب أن يكون اسم المستخدم فريدًا.'
})
username.addEventListener('focusout',(e)=>{
	const valueUsername=e.target.value.trim();
	if(valueUsername.length>0){
		console.log(valueUsername)
		FormSendData('user','checkUsername',[{userName:valueUsername}]).then(data=>{
			if(data.success)
				{
					textUsername.style.color='green'
					textUsername.innerHTML=data.message
				}else{
					textUsername.style.color='red'
					textUsername.innerHTML=data.message
				}
		})
	}
})

// Example usage of the imported `FormSendDate` function
FormData.addEventListener('submit',(e)=>{
	e.preventDefault();
	FormSendData('user','create',null,FormData).then(data=>{
		
	})
});
function getUser()
{
    FormSendData('employees','only').then(data=>{
      
       if(Array.isArray(data) && data.length > 0)
    {
        selectEmployees.innerHTML=''
		selectEmployees.innerHTML='<option value="" disabled selected>اختر موظفًا</option>'
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.EmployeeID
                option.innerHTML=e.FullName
                selectEmployees.appendChild(option)
        }
        )
    }
    })
}

getdate()

function getdate()
{
FormSendData('user','write').then(data => {
	Tbody.innerHTML='';
	if(data.success){
			 message.classList.add('warning')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
	}else{
			data.forEach((item,index)=>{
			
		let user=new Users(item,index)
			user.innerHTML()
	})
	}

})
}

class Users
{
	constructor(data,index)
	{
		this.UserID=data.UserID
		this.Username=data.Username
		this.Password=data.Password
		this.EmployeeID=data.EmployeeID
		this.Salt=data.Salt
		this.Role=data.Role
		this.IsActive=data.IsActive
		this.LastLogin=data.LastLogin
		this.FullName=data.FullName
		this.Email=data.Email
		this.index=index;
		
	}
	innerHTML()
	{
		
		let tr =document.createElement('tr')
			tr.innerHTML=`
					<td>${this.Username}</td>
                        <td>${this.Email}</td>
                        <td>${this.Role}</td>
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
		btnEdit.addEventListener('click',()=>{this.update(this)})
		btndele.addEventListener('click',()=>{
			if(confirm(`هل أنت متأكد من حذف المستخدم ${this.Username} ؟`)){
				FormSendData('user','delete',[{UserID:this.UserID,EmployeeID:this.EmployeeID}]).then(data=>{
					if(data.success){
						message.classList.add('success')
						message.innerHTML='<span>'+ data.message +'</span>'
						getdate()
						setTimeout(()=>{
							message.classList.remove('success')
							} ,1000)
					}else{
						message.classList.add('error')
						message.innerHTML='<span>'+ data.message +'</span>'

						setTimeout(()=>{
							message.classList.remove('error')	
						 }
						 ,1000)
					}
				})
			}
		})
	}
	update()
	{
		let userUdate=boxUsers.cloneNode(true)
		
		boxUsers.parentElement.appendChild(userUdate)
		userUdate.classList.add('active')
		const btnCloseUpdate=userUdate.querySelector('.Cloes')
		btnCloseUpdate.addEventListener('click',()=>{
			userUdate.classList.remove('active')
			userUdate.remove()
		})
		userUdate.querySelector('.title').innerHTML=`
	   <h2>
			تعديل على بيانات  المستخدم ${this.Username}
		</h2>
	   `
		const From=userUdate.querySelector('form');
		From.username.value=this.Username
		From.Password.value=this.Password
		From.Role.value=this.Role
		From.Salt.value=this.Salt
		From.username.addEventListener('focusin',()=>{
			const textUsername=userUdate.querySelector('#text-username');
			textUsername.style.color='black'
			textUsername.innerHTML='يجب أن يكون اسم المستخدم فريدًا.'
		})
		From.username.addEventListener('focusout',(e)=>{
			const valueUsername=e.target.value.trim();	
			if(valueUsername.length>0 && valueUsername!=this.Username){
				const textUsername=userUdate.querySelector('#text-username');
				
				FormSendData('user','checkUsername',[{userName:valueUsername}]).then(data=>{
					if(data.success)
						{
							textUsername.style.color='green'
							textUsername.innerHTML=data.message
						}else{
							textUsername.style.color='red'
							textUsername.innerHTML=data.message
						}	
				})
			}
		})

		
		FormSendData('employees','only').then(data=>{
       
       if(Array.isArray(data) && data.length > 0)
    {
       From.titleEmployees.innerHTML=''
	 
        data.forEach(e=>{
            let option=document.createElement('option')
                option.value=e.EmployeeID
                option.innerHTML=e.FullName
					if(e.EmployeeID==this.EmployeeID)
					{
						option.selected=true
					}
                From.titleEmployees.appendChild(option)
        }
        )
    }
    })
		From.addEventListener('submit',(e)=>{
			e.preventDefault();
	
			
	

				
			FormSendData('user','update',[{
				UserID:this.UserID,
			}],From).then(data=>{
			
				if(data.success){
					message.classList.add('success')
					message.innerHTML='<span>'+ data.message +'</span>'
					getdate()
					setTimeout(()=>{
						message.classList.remove('success')  
						
					 } ,1000)
				}else{
					message.classList.add('error')
					message.innerHTML='<span>'+ data.message +'</span>'
					setTimeout(()=>{
						message.classList.remove('error')	
						userUdate.classList.remove('active')
						userUdate.remove()
					 } ,1000)
				}
			})
		})
	}
}

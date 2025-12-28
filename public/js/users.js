import { FormSendData ,message   } from './main.js';
const Tbody=document.getElementById('tbody')
const boxUsers=document.getElementById('addUsersBox');
const btnAddUsers=document.getElementById('addUsers');
const username=document.getElementById('username');
const textUsername=document.getElementById('text-username');
const btnClose=document.getElementById('Cloes');
btnClose.addEventListener('click',()=>{
	boxUsers.classList.remove('active')
})
btnAddUsers.addEventListener('click',()=>{
	boxUsers.classList.add('active')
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


class Users
{
	constructor(data,index)
	{
		this.UserID=data.UserID
		this.Username=data.Username
		this.Password=data.Password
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

	}
	update()
	{

	}
}

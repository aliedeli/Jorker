import { FormSendData ,message   } from './main.js';
const Tbody=document.getElementById('tbody')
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
		console.log(data)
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
}

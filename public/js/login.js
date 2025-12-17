

const FormLogin = document.getElementById('FormLogin')
const message=document.querySelector('.message')
FormLogin.addEventListener('submit',e=>{
    
    e.preventDefault();
    FormSendDate('login','login',[],FormLogin).then(data=>{
        console.log(data)
          if(data.status)
                    {   
                       
                       message.classList.add('success')
                        message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('success')  
                            location.href=data.href
                         } ,1000)
                    }else{
                        message.classList.add('warning')
                         message.innerHTML='<span>'+ data.message +'</span>'
                        setTimeout(()=>{
                            message.classList.remove('warning')  
                            
                         } ,1000)
                    }
    }).catch(err => {
  console.error("حدث خطأ أثناء الاتصال:", err);
});
})

 function FormSendDate(action,method,data=[],form)
{
    return new Promise((r)=>{
        let xhr= new XMLHttpRequest()
            xhr.open('POST','/post',true)
            xhr.onreadystatechange=()=>{
                console.log(xhr)
                if(xhr.status == 200 && xhr.readyState == 4 )
                {
                    r(JSON.parse(xhr.response))

                }else{
                    
                }
            }
            let formData=new FormData(form || null)
                formData.append('action',action)
                 formData.append('method',method)
                 if(data.length > 0)
                 {
                    data.forEach((itme) => {
                        for(let key in itme)
                              formData.append(key,itme[key])
                        
                    });
                 }

                 xhr.send(formData)

    })

    
}

//  FormLogin.addEventListener('submit',e=>{
//     e.preventDefault()
//     let xhr =new XMLHttpRequest()
//         xhr.open('POST','/post',true)
//         xhr.onreadystatechange=()=>{
//             if(xhr.status == 200 && xhr.readyState == 4)
//             {
//                 console.log(xhr.responseText)
//                if(JSON.parse(xhr.response))
//                {
//                 let data=JSON.parse(xhr.response)
                
//                 

//                }
//             }

//         }
//         let data= new FormData(FormLogin)
//             data.append('action','login')
//             data.append('method','login')
//             xhr.send(data)
//  })

 
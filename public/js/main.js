
 const message=document.querySelector('.message')
 const getData=document.querySelectorAll('[data-data]')
 function FormSendData(action, method, data = [], form = null) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/post', true);
        xhr.onreadystatechange = () => {
         
            if (xhr.status == 200 && xhr.readyState == 4) {
                resolve(JSON.parse(xhr.response));
            } else if (xhr.readyState === 4) {
                reject('ERROR');
            }
        };


   
      let   formdata= null;
if (form instanceof HTMLFormElement) {
    formdata = new FormData(form);
} else {
    // غير ذلك → أنشئ FormData فارغ
    formdata = new FormData();
}
        

        formdata.append('action', action);
        formdata.append('method', method);
        if (Array.isArray(data) && data.length > 0) {
            data.forEach((item) => {
                for (let key in item) {
                    formdata.append(key, item[key]);
                }
            });
        }

        xhr.send(formdata);
    });
}
export class paginationView
{
    constructor()
    {
        this.start=0
        this.end=0
        this.currentPage=1
        this.totalPage=0
        this.hasNext=null
        this.hasPrev=null
        this.array=[]
        this.itemsPage=10
        this.nameClass='';
        this.body=null;
        this.pageinfo;
     
        
    }
    displayPage()
    {
         this.totalPage=  Math.ceil(this.array.length / this.itemsPage)
        this.start=(this.currentPage -1) * this.itemsPage
        this.end=this.start + this.itemsPage
        this.view()
    }
    button()
    {
                this.hasNext.addEventListener('click',()=>{
            if(this.hasNext && this.currentPage < this.totalPage)
            {
                this.currentPage++  
                this.start=(this.currentPage -1) * this.itemsPage
                this.end=this.start + this.itemsPage
                this.view()
            }
           

            })
               this.hasPrev.addEventListener('click',()=>{
              
            if(this.hasPrev && this.currentPage > 1)
            {
                this.currentPage--  
                this.start=(this.currentPage -1) * this.itemsPage
                this.end=this.start + this.itemsPage
                this.view()
            }})
           
    }
    view()
    {
        this.pageinfo.textContent=`Page ${this.currentPage}  of ${this.totalPage}`
         this.body.innerHTML = '';
       this.array.slice(this.start,this.end).forEach((item,index )=>{
       
           this.set(item,index)
         
       })
     
    }
    }

// console.log(getData[0].getAttribute('data-data'))

// Explicit named export (file is an ES module)
export function primaryID()
{
    let id= new Date().getTime()
      let newid=id.toString().slice(8)
    return newid
}
export { FormSendData ,message};


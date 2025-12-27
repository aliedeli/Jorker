 function FormSendData(action: string, method: string, data = [], form: any = null) {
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
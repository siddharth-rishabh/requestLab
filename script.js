const url = document.querySelector(".url");
const btn = document.querySelector(".send");
const method = document.querySelector(".method");
const responseBox = document.querySelector(".response");
const resStatus = document.querySelector(".status");
const headerKey = document.querySelector(".key");
const headerValue = document.querySelector(".value");
const timing = document.querySelector(".time");

function getHeaders(){
    const headers = {};
    if(headerKey.value.trim() && headerValue.value.trim()){
        headers[headerKey.value.trim()] = headerValue.value.trim();
    }
    return headers;
}

function getBody(){

    const bodyText = document.querySelector(".body").value.trim();
    let reqBody ="";

    if(method.value === "GET" || method.value ==="DELETE"){
        return undefined;
    }
            if(bodyText ===""){
                reqBody={};
            }else{
                reqBody = JSON.parse(bodyText);
            }
        return reqBody;
}

console.log(getHeaders());


btn.addEventListener("click", async function(e){
    e.preventDefault();
    if(url.value.trim()!==""){
        console.log("URL: "+ url.value);
        console.log("Method: "+ method.value);

        try{
           const options ={
            method: method.value,
            headers: getHeaders(),    
           }
           const body = getBody();
           if(body!=undefined){
            options.body= JSON.stringify(body);
           };
           const startTime = performance.now();
            const response = await fetch(url.value, options);
           const endTime = performance.now();
           const duration = endTime - startTime;
           timing.textContent = duration.toFixed(2) + " ms";

        if(!response.ok){
        throw new Error("HTTP Error: " +response.status);
        }
    console.log(response.status);
    
    const data = await response.json();
    console.log(data);

    resStatus.textContent = response.status;
    responseBox.innerHTML= JSON.stringify(data, null, 2);
        }catch(err){
            console.log("request failed: " +err.message);
            resStatus.textContent = "Error";
            responseBox.textContent = err.message;
        }
    }else{
        console.log("Invalid input!!");
    }
})
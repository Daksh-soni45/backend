const http=require('http');
const fs=require('fs');
const url=require('url');
const myserver=http.createServer((req,res)=>{
    const data=`${req.url} url paayi gayi`;
    const myurl=url.parse(req.url);
    console.log(myurl);
    
    fs.appendFile("log.txt",data,(err,re)=>{
    switch(myurl.pathname){
        case "/":res.end("Homepage");
        case "/about":
            const username=myurl.query.myname;
    }
    }) 
})
myserver.listen(8000,()=>{
console.log("hello server bhai");
});
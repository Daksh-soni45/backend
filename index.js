// const fs=require('fs');
// const os=require('os');
// //async kuch return nahi karta 
// fs.readFile("./dd.md","utf-8",(err,res)=>{
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log(res);
//     }
// })

// console.log(fs.statSync("./dd.md"));
// console.log(os.cpus().length);
// const http=require('http');
// const fs=require('fs');
// const myserver=http.createServer((req,res)=>{
// const log=`${Date.now()}:New request received\n`;
//     fs.appendFile("./log.txt",log,(err,data)=>{
//         if(err)console.log("you should die");
//         else console.log("server its done bro");
//     });
//     res.end("i am out");
// });
// myserver.listen(8000,()=>console.log("server started"));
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
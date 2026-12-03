const http=require('http');
const fs=require('fs');
const url=require('url');
const express=require('express');

app=express();
app.get("/",(req,res)=>{
    return res.send("Hevvvvllo");
});
app.get("/about",(req,res)=>{


    return res.send("hello "+ req.query.name +req.query.age);
})
app.listen(5000,()=>{
    console.log("fdvd");
})
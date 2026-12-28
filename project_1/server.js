const express=require('express');
const fs=require('fs');
const path=require('path');
const app=express();
const mongoose=require('mongoose'); 
const PORT=8000;


//connection
mongoose.connect("mongodb://127.0.0.1:27017/yt-kids").then(()=> console.log("db connected")).catch((err)=>console.log(err));


//schema
const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    jobTitle:{
        type:String,
    },
    gender:{
        type:String,
    }
},{timestamps:true});


//model
const User=mongoose.model("user",userSchema);


//middleware
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use((req,res,next)=>{
    fs.appendFile("./log.txt",`\n ${Date.now()}:${req.ip} ${req.method} : ${req.path}`,(err,data)=>{
        next();
    })
})

//routes
app.get('/users',async(req,res)=>{
    const allDbusers=await User.find({});
    const html=`<ul>
       ${allDbusers.map(user =>`<li>${user.firstName}-${user.email}</li>`)}
    </ul>`
    res.send(html);
})

app.get('/api/users',async(req,res)=>{
    const allDbusers=await User.find({});
    return res.json(allDbusers);
})

app.get('/api/users/:id',async(req,res)=>{

    const user= await User.findById(req.params.id);
    if(!user)return res.status(404).json({error:"user not available"}
    );
    return res.json(user);
})

app.post("/api/users",async(req, res) => {
    const body = req.body;
    if (
        !body ||
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.job_title
    ) {
        return res.status(400).json({
            msg: "All fields are required"
        });
    }
    const result=await User.create({
        firstName:body.first_name,
        lastName :body.last_name,
        email:body.email,
        gender:body.gender,
        jobTitle :body.job_title,
    });
    console.log(result);
    return res.status(201).json({msg:"created"});
});


app.listen(PORT,()=>{
    console.log(`loading on port ${PORT}`);
})
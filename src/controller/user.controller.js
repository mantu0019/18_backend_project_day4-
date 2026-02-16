const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");



async function registerController(req,res){
 
const {username,password,email,bio,imgProfile} = req.body;

const emailExists = await userModel.findOne({email});

 if(emailExists){
    return res.status(409).json({
        message:"email address is already exists"
    })
 }

const passConvert = await bcrypt.hash(password,10);


const user = await userModel.create({
username,password:passConvert,email,bio,imgProfile
})


const token = jwt.sign({
    id:user._id,
    emial:user.email
},process.env.JWT_SECRET,{expiresIn:"1d"});

res.cookie("jwt_token",token);
 
res.status(201).json({
    message:"user register succesfully",
    user:{
        username:user.username,
        email:user.email,
        bio:user.bio,
        imgProfile:user.imgProfile,
        id:user._id
    },
    token
})

 
}



async function loginController(req,res){

 const {username,email,password} = req.body;

 const user = await userModel.findOne({
    $or:[
     {username:username},
     {email:email}   
    ]
 })
  

if(!user){

    return res.status(404).json({
        message:"not found data"
    })
}

const passwordCheck = await bcrypt.compare(password,user.password)

if(!passwordCheck){
    return res.status(401).json({
        message:"invalid password"
    })
}
 const token = jwt.sign({
    id:user._id
},process.env.JWT_SECRET,{expiresIn:'1d'})

res.cookie("jwt_token",token);

res.status(201).json({
    message:"you'r logged In"
})
 }
 

module.exports = {
    registerController,
    loginController
    
}
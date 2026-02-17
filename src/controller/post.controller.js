const postModel = require("../models/post.model");
const jwt = require("jsonwebtoken");
const ImageKit = require("@imagekit/nodejs");
const {toFile} =require("@imagekit/nodejs");



const imagekit = new ImageKit({
    privateKey:process.env.IMGKIT_KEY
})
  
async function createPostController(req,res){

 console.log(req.body,req.file);

// const token = req.cookies.jwt_token;

// if(!token){
//     return res.status(401).json({
//         message:"token not provided unauthrized access",

//     })
// }


// let decoded = null

// try{
//   decoded = jwt.verify(token,process.env.JWT_SECRET)
   
// }catch (err){
// return res.status(401).json({
//     message:"user not found"
// })
// }

// console.log(decoded)

const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer),"file"),
    fileName:"test",
    folder:"cohort_day_4"
})


const post  = await postModel.create({
    caption:req.body.caption,
    imgUrl:file.url,
    user:req.user.id
})

res.status(201).json({
    message:"post created succesfully",
    post
})

 
}


async function getPostController(req,res){

// const token = req.cookies.jwt_token;


// if(!token){
//     return res.status(401).json({
//         message:"unauthrized Access"
//     })
// }

// let decoded =null;


// try{
//     decoded = jwt.verify(token,process.env.JWT_SECRET)
// }catch(err){
//     res.status(401).json({
//         message:"invalid token"
//     })
// }

const userId = req.user.id;

const post  = await postModel.find({
    user:userId
})

res.status(200).json({
    message:"post fatched succesfully",
    post
})






}


async function getPostDetailController(req,res){

// const token = req.cookies.jwt_token;

// if(!token){
//    return res.status(401).json({
//          message:"unauthrized access"
//     })
// }


// let decoded = null
// try{
//     decoded = jwt.verify(token,process.env.JWT_SECRET)
// }catch(err){


//     return res.status(401).json({
//         message:"invalid token"
//     })
// }


const userId = req.user.id;

const postId= req.params.postId;

const post = await postModel.findById(postId);
 

 if(!post){
    return res.status(404).json({
        message:"post Note found"
    })
 }


 const isValidUser = post.user.toString() === userId;


 if(!isValidUser){

    return res.status(403).json({
        message:"forbidden Contents"
    })
 }


 return res.status(200).json({
    message:"post fetched succesfully",
    post
 })


 

}





 

module.exports ={
    createPostController,
    getPostController,
    getPostDetailController
}
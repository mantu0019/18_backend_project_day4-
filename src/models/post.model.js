const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    caption:{
        type:String,
        default:""
    },
    imgUrl:{
        type:String,
        required:[true,"imgurl is required"]
    },user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,'user id is required for upload a post']
    }
})


const postModel = mongoose.model("posts",postSchema);
module.exports = postModel;
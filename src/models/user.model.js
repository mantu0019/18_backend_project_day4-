const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"this is username is already exists"],
        required:[true,"username is required"]
    },
    password:{
        type:String,
        required:[true,'password required']
    },
    email:{
        type:String,
        unique:[true,"this email address is already exists"],
        required:[true,"email is required"]
    },
    bio:String,
    imgProfile:{
        type:String,
        default:"https://ik.imagekit.io/atuzkttsn/default.jpg?updatedAt=1770809896325"
    }

})


const userModel = mongoose.model("users",userSchema);

module.exports = userModel;
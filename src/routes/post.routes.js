const express  = require("express");

const postRouter = express.Router();
const postController = require("../controller/post.controller")
const multer = require("multer");
const identifyUser = require("../middlewares/post.middleware")

const upload = multer({storage:multer.memoryStorage()})


postRouter.post("/",identifyUser,upload.single("img"), postController.createPostController) 

postRouter.get("/",identifyUser, postController.getPostController)
 

postRouter.get("/details/:postId",identifyUser,postController.getPostDetailController)




module.exports = postRouter 
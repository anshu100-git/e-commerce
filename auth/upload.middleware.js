const multer = require("multer")
const path = require("path")
const cloudinary = require("../config/cloudinary_config")
const clodstor = require("multer-storage-cloudinary")
const storage = new clodstor.CloudinaryStorage({
    cloudinary,
    params:{
        folder:"uploads",
         resource_type: "image",
    }
})

const fileFilter = (req,file,cb)=>{
    const allowedTypes = ["image/jpeg","image/jpg","image/png"]
    if(allowedTypes.includes(file.mimetype)){
        cb(null,true)
    }else{
        cb(new Error("Only images file are allowed"),false)
    }
}
const upload = multer({
    storage
    ,fileFilter, limits: {
        fileSize: 5 * 1024 * 1024,
    }
})
module.exports = upload
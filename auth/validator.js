
const ApiError = require("../utilise/ApiError");

 const validator = (Schema)=>{
    return(req,res,next)=>{
        const {error,value}=Schema.validate(req.body,{
            abortEarly:false,
            stripUnknown:true
        })
        if(error){
            throw new ApiError("please provide correct input",400)
        }
        req.body = value
    next() 
  }
 }
 module.exports = validator
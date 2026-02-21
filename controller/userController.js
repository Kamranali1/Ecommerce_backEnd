import userModel from '../model/userModel.js'
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { json } from 'express'


const createToken = (id)=>{
return jwt.sign({id},process.env.JWT_TOKEN_SECRET)
}


const loginUser = async (req,res) =>{

    try{

    
    const{email,password} = req.body 

     const user = await userModel.findOne({email})
      if(!user){
        res.json({success:false ,msg:'User does not exists'})
      }
       const isMatch  = await bcrypt.compare(password,user.password)
       if(isMatch){
           const Token = createToken(user._id)
          res.json({success:true ,Token})
       }  else {
        res.json({success:false , msg:"inavlid credentials"})
       }  
    }catch(error) {
        res.json({success:false,msg:error.message})
        console.log(error)
    }
    


}
const registerUser = async (req,res)=>{

    try{
   
         const {name,email,password} = req.body
    //checking usesr already exists or not 
        const exists = await userModel.findOne({email});
     if(exists){
                return res.json({success:false , msg:'User already exists'})
    }
    if(!validator.isEmail(email)){
        return res.json({
            success:false,msg:'enter a valid email'
        })
    }
    if(password.length<8){
      return res.json({success:false, msg:'please enter a strong password'})
    }
          
     //hashing user  password
     const salt = await bcrypt.genSalt(10)
     const hashedPass = await bcrypt.hash(password,salt)
 
      const newUser = new userModel({
        name,
        email,
        password:hashedPass 
      })
      const user  = await newUser.save();
       const token = createToken(user._id)
       res.json({success:true,token})


    }catch(error){
        console.log(error)
           res.json({success:false,msg:error.message})
    }

}
const adminLogin =  async (req,res)=>{    
try{
    const {email,password} = req.body
    if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
    const token =  jwt.sign(email+password,process.env.JWT_TOKEN_SECRET);
     res.json({success:true,token})
    }  else {
      res.json({success:false ,msg:"invalid credentials"})       
    } 
}catch(error){
    
    res.json({success:false,msg:error.message})
}


}


export {loginUser,registerUser,adminLogin}

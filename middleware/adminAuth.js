import jwt from 'jsonwebtoken'

const adminAuth =async (req,res,next)=>{
  try{

      const {token} = req.headers  
      const token_decode = jwt.verify(token,process.env.JWT_TOKEN_SECRET)
    
    if(!token){
    res.json({success:false,msg:"not Authoriezed"})
   }
   if(token_decode !== process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD ){
       res.json({success:false , msg:" not authorized"})
    }
    next()
}catch(error){
    res.json({success:false ,msg:error.message})
}

}

export default adminAuth

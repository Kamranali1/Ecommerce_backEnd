import jwt from "jsonwebtoken"

const auth = async (req, res, next) => {
    const { token } = req.headers
    if(!token){
        res.json({success:false,msg:"login to add"})
    }
    try{    
        const token_decode = jwt.verify(token, process.env.JWT_TOKEN_SECRET)
        req.body.userId = token_decode.id  
        next()
}catch(error){
    res.json({success:false,msg:error.message})
    console.log(error)
}
}
export default auth
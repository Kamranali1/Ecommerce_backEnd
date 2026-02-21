import userModel from '../model/userModel.js'

const addToCart = async (req,res)=>{
try{
  const {userId,itemId,size} = req.body
  const userData = await userModel.findById(userId)
  let cartData = await userData.cartData

  if(cartData[itemId]){
        if(cartData[itemId][size]){
               cartData[itemId][size] +=1
        }else{
             cartData[itemId][size] = 1
        }
  }else{
    cartData[itemId] = {}
    cartData[itemId][size]  = 1 
  }

  
  await userModel.findByIdAndUpdate(userId,{cartData})
  res.json({success:true , msg:'prodect added to cart'})


}catch(error){
    res.json({success:false,msg:error.message})
    console.log(error)
}
} 

const updateCart = async (req,res)=>{
 try{
   const {userId,itemId,size,quantity} = req.body
   const userData = await userModel.findById(userId)
   let cartData = await userData.cartData
  cartData[itemId][size] = quantity 
    await userModel.findByIdAndUpdate(userId,{cartData}) 
   res.json({success:true,msg:'cartupdated'})
  }catch(error){
     res.json({success:false,msg:error.message})
  }

}
const getCartData = async (req,res)=>{
 try{
   const {userId} = req.body
   const userData = await userModel.findById(userId)
   let cartData = userData.cartData
   res.json({success:true,cartData})
  }catch(error){
    res.json({success:false,msg:error})
  }
}
export {addToCart,updateCart,getCartData}
import orderModel from "../model/ordermodel.js"
import userModel from "../model/userModel.js"
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
//global variables
const currency = "pkr"
const delivery = 100

// placing order for Cash On Delivery
const placeOrder = async (req, res) => {
     try {
          const { userId, items, amount, address } = req.body

          const orderData = {
               userId,
               items,
               amount,
               address,
               paymentMethod: 'cash on delivery',
               date: Date.now(),
          }
          const newOrder = new orderModel(orderData)
          await newOrder.save()

          await userModel.findByIdAndUpdate(userId, { cartData: {} })

          res.json({ success: true, msg: 'order placed' })

     } catch (error) {
          console.log(error)
          res.json({ success: false, msg: error.message })


     }


}

// placing order for Stripe
const placeOrderStripe = async (req, res) => {

     try {

          const { userId, items, amount, address } = req.body
          const { origin } = req.headers
          const orderData = {
               userId,
               items,
               amount,
               address,
               paymentMethod: 'Stripe',
               date: Date.now(),
          }
          const newOrder = new orderModel(orderData)
          await newOrder.save()

          const line_items = items.map((item) => ({
               price_data: {
                    currency: currency,
                    product_data: {
                         name: item.name
                    },
                    unit_amount: item.price * 100,
               },
               quantity: item.quantity,
          }));
          line_items.push({
               price_data: {
                    currency: currency,
                    product_data: {
                         name: 'Delivery Charges'
                    },
                    unit_amount: delivery * 100,
               },
               quantity: 1,
          })

          const session = await stripe.checkout.sessions.create({
               success_url:`${origin}/verify?success=true&orderId=${newOrder._id}`,
               cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
               line_items,
               mode:'payment'
          })

          res.json({success:true,session_url:session.url})

     } catch (error) {

           console.log(error)
           res.json({success:false,msg:error.message})
     }

}

//verify Stripe
const verifyStripe = async (req,res)=>{
     const {orderId,success,userId } = req.body
try{
   if(success === 'true'){
       await orderModel.findByIdAndUpdate(orderId,{Payment:true})
       await userModel.findByIdAndUpdate(userId,{cartData:{}})
       res.json({success:true})
     }else{
          await orderModel.findByIdAndDelete(orderId)
          res.json({success:false})
     }
}catch(error){
     console.log(error)
     res.json({success:false,msg:error.message})
}
}

// placing order for RazorPay
const placeOrderRazorPay = async (req, res) => {

}

// Display all orders for admin panel 
const allOrders = async (req, res) => {

     try {
          let allOrder = await orderModel.find()
          res.json({ success: true, allOrder })

     } catch (error) {
          console.log(error)
          res.json({ succes: true, msg: error.message })
     }

}
// user order display funtion 
const userOrders = async (req, res) => {
     try {
          const { userId } = req.body
          const userorder = await orderModel.find({ userId: userId.toString() })
          res.json({ success: true, userorder })
     } catch (error) {
          console.log(error)
          res.json({ success: false, msg: error.message })
     }
}
//update order status
const updateStatus = async (req, res) => {
     try {
          const { orderId, status } = req.body
          await orderModel.findByIdAndUpdate(orderId, { status })
          res.json({ success: true, msg: "status updated" })
     } catch (error) {
          res.json({ success: false, msg: error.message })
          console.log(error)
     }
}
export { updateStatus, userOrders, placeOrder, placeOrderRazorPay, placeOrderStripe, allOrders,verifyStripe }
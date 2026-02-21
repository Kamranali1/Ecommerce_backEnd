import express from 'express'
import  {updateStatus ,userOrders,placeOrder,placeOrderRazorPay,placeOrderStripe,allOrders ,verifyStripe } from '../controller/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import auth from '../middleware/auth.js'

const orderRouter = express.Router()


//admin features 
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)
//payment Features
orderRouter.post('/place',auth,placeOrder)
orderRouter.post('/stripe',auth,placeOrderStripe)
orderRouter.post('/razorpay',auth,placeOrderRazorPay)
//user Features
orderRouter.post('/userorders',auth,userOrders)
orderRouter.post('/verifyStripe',auth,verifyStripe)
export default orderRouter


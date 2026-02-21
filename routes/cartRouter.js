import express from "express"
import { addToCart, getCartData, updateCart } from "../controller/cartController.js"
import auth from "../middleware/auth.js"
const cartRouter = express.Router()

cartRouter.post('/add',auth, addToCart)
cartRouter.post('/update',auth,updateCart)
cartRouter.post('/get',auth,getCartData)
export default cartRouter

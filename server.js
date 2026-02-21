import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectdb from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRoutes from './routes/productRoutes.js'
import cartRouter from './routes/cartRouter.js'
import orderRouter from './routes/orderRoutes.js'

//App Config
const app = express()
const port = process.env.PORT || 4000 
connectdb()
connectCloudinary()
// middlewares 
app.use(express.json())
app.use(cors())
//api endpoints 
app.use('/api/user', userRouter)
app.use('/api/product',productRoutes)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

app.get('/',(req,res)=>{
res.send('Api Working')
})

app.listen(port,()=>console.log(`Server started on PORT :`+port))

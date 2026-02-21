import express from 'express'
import { listProduct,addProduct,removeProduct,singleProduct } from '../controller/productController.js'
import upload from '../middleware/multer.js'
import adminAuth from '../middleware/adminAuth.js'

const productRoutes = express.Router()
productRoutes.post('/add',adminAuth,upload.fields([{name:'image1',maxCount:1},{name:'image2',maxCount:1},{name:'image3',maxCount:1},{name:'image4',maxCount:1}]),addProduct)
productRoutes.post('/remove',adminAuth,removeProduct)
productRoutes.post('/single',singleProduct)
productRoutes.get('/list',listProduct)

export default productRoutes
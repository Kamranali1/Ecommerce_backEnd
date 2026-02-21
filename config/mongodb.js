import mongoose, { connect } from 'mongoose'
const connectdb = async ()=>{
  
    mongoose.connection.on('connected',()=>{
        console.log('Database Connected')
    })
     

    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)
}
export default connectdb

import mongoose, { connect } from "mongoose";
import dotenv from 'dotenv'

dotenv.config()


const connectDB =() => {
    mongoose.connect(process.env.MONGO_URI)
    .then(() =>{
        console.log("Database Started")
    })
    .catch((error) =>{
        console.log(error)
    })
}
export default connectDB
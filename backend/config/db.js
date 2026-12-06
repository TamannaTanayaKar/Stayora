import mongoose from "mongoose"
const connectDb=async()=>{
 try{
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected successfully")

 }catch(error){
    console.log(`Database connection error ${error.message} `)
 }
}

export default connectDb
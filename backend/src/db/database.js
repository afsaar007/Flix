import mongoose from 'mongoose'

const connectDb = async ()=>{
    try{
      await mongoose.connect(process.env.MONGO_URI)
        console.log('connected server ✅')
        
    }catch(err){
        console.log('failed to connect ❌')
        process.exit(1);
        throw err;
    }
}

export default connectDb
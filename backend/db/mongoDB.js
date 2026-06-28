import mongoose from "mongoose";

async function ConnectDB() {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected to MongoDB");
    }
    catch(error){
        console.log(error);
    }
}
export default ConnectDB;
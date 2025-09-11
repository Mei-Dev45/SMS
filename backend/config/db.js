import mongoose from "mongoose";
import "dotenv/config"

const DB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("DB connected successfully");
    } catch (e) {
    console.log("ERROR : Db not connect",e.message);
    
    }
}
export default DB
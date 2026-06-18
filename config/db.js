import mongoose from "mongoose";


export const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo db connect succesffuly")
    } catch (error) {
        console.log("Error in db connection",error)
        process.exit(1)
    }
}
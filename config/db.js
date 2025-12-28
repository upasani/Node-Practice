import mongoose from "mongoose";

export const ConnectDb = async () => {
    console.log("connecting with db as well")
    await mongoose.connect(process.env.MONGO_URI)
}
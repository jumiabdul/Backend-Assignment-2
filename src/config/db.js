import mongoose from "mongoose";

const URL ="mongodb+srv://jumiabdul_db_user:RestAPICluster123@restapicluster.z8sk4ir.mongodb.net/?appName=RestAPICluster"

const dbConnect = async ()=>{
    try {
        await mongoose.connect(URL);
        console.log("Database connected successfully..!!");
    } catch (error) {
        console.log("Database failed to connect because ",error);
    }
};

export default dbConnect;
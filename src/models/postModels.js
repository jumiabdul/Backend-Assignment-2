import mongoose, { Schema } from "mongoose";

const postSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true }
    }
)

const postModel = mongoose.model("Post", postSchema);

export default postModel;
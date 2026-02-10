import express from "express";
import postModel from "../models/postModels.js";

const router = express.Router();

//GET all posts
router.get("/getPosts", async (req, res) => {
    try {
        const posts = await postModel.find();
        res.json({posts});
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
})

//ADD a post
router.post("/addPosts", async (req, res) => {
    try {
        const newPost = new postModel(req.body);
        await newPost.save();
        res.status(201).json({msg:"Post added successfully..!!",newPost: newPost});
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
})

//DELETE a post
router.delete("/delPosts/:id", async (req, res) => {
    try {
        const deletedPost = await postModel.findByIdAndDelete(req.params.id);
        res.json({ msg: "Post deleted successfully..!!", Postdeleted: deletedPost })
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
})

//PATCH or Update a post
router.patch("/post/:id", async (req, res) => {
    try {
        const updatedPost = await postModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({ msg: "Post updated successfully..!!", Postupdated: updatedPost })
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
})

export default router;
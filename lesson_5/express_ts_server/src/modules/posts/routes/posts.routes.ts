import { Router } from "express";
import { v7 } from "uuid";

import { Post } from "../posts.types";
import { error } from "node:console";

const router = Router();

const posts: Post[] = [
    {id: v7(),title: "Cloudy weather", text: "The weather is cloudy today."},
    {id: v7(),title: "Job", text: "I got a new job!"}
];

// GET /posts

router.get("/", (_req, res) => {
    res.status(200).json(posts);
});

router.get("/:id", (req,res)=>{
    const {id} = req.params;
    const post = posts.find((post) => post.id === id);

    if(!post){
        return res.status(404).json({error: `Post with id ${id} not found`});
    }
    res.status(200).json(post);
})

router.post("/", (req, res) => {
    const { title, text } = req.body;

    if(!title || !text) {
        res.status(400).json({error: "Bad request."});
    }

    const post = {id: v7(),
        title,
        text
    };
    posts.push(post);
    res.status(201).json(post);
});

router.patch("/:id", (req, res) => {
    const { id } = req.params;
    const { title, text } = req.body;

    const post = posts.find((post) => post.id === id);

    if(!post){
        return res.status(404).json({error: `Post with id ${id} not found`});
        throw new Error(`Not found`);
    }

    if(!title && !text) {
        return res.status(400).json({error: "Bad request."});
    }
    if(title) {post.title = title;}
    if(text) {post.text = text;}

    res.status(200).json(post);
})

router.delete("/:id", (req, res) => {
    const { id } = req.params;
    const post = posts.find((post) => post.id === id);

    if(!post){
        return res.status(404).json({error: `Post with id ${id} not found`});
        throw new Error(`Not found`);
    }

    const indexOfPost = posts.findIndex((post) => post.id === id);
    posts.splice(indexOfPost, 1);
    
    res.status(200).json({message: `Post with id ${id} deleted`});
});

export default router;

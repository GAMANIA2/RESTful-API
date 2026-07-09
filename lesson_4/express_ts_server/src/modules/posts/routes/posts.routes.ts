import { Router } from "express";
import { v7 } from "uuid";

import { Post } from "../posts.types";

const router = Router();

const posts: Post[] = [
    {id: v7(),title: "Cloudy weather", text: "The weather is cloudy today."},
    {id: v7(),title: "Job", text: "I got a new job!"}
];

// GET /posts

router.get("/", (_req, res) => {
    res.status(200).json(posts);
});

export default router;

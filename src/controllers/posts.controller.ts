import { Request, Response } from 'express';
import { postsService } from '../services/posts.service';

export const getAllPosts = (req: Request, res: Response) => {
    const { authorId, published } = req.query;

    let posts;

    if (authorId) {
        posts = postsService.findByAuthor(authorId as string);
    } else if (published === 'true') {
        posts = postsService.findPublished();
    } else {
        posts = postsService.findAll();
    }

    res.json({
        success: true,
        data: posts,
        count: posts.length,
    });
};

export const getPostById = (req: Request, res: Response) => {
    const { id } = req.params;
    const post = postsService.findById(id);

    if (!post) {
        return res.status(404).json({
            success: false,
            message: 'Post not found',
        });
    }

    res.json({
        success: true,
        data: post,
    });
};

export const createPost = (req: Request, res: Response) => {
    const { title, content, authorId, tags, published } = req.body;

    const newPost = postsService.create({
        title,
        content,
        authorId,
        tags,
        published,
    });

    if (!newPost) {
        return res.status(400).json({
            success: false,
            message: 'Invalid author ID',
        });
    }

    res.status(201).json({
        success: true,
        data: newPost,
        message: 'Post created successfully',
    });
};

export const updatePost = (req: Request, res: Response) => {
    const { id } = req.params;
    const updates = req.body;

    const updatedPost = postsService.update(id, updates);

    if (!updatedPost) {
        return res.status(404).json({
            success: false,
            message: 'Post not found',
        });
    }

    res.json({
        success: true,
        data: updatedPost,
        message: 'Post updated successfully',
    });
};

export const deletePost = (req: Request, res: Response) => {
    const { id } = req.params;
    const deleted = postsService.delete(id);

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: 'Post not found',
        });
    }

    res.json({
        success: true,
        message: 'Post deleted successfully',
    });
};

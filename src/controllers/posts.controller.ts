import { Request, Response } from 'express';
import { postsService } from '../services/posts.service';

export const getAllPosts = (req: Request, res: Response): void => {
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

export const getPostById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const post = postsService.findById(id);

    if (!post) {
        res.status(404).json({
            success: false,
            message: 'Post not found',
        });
        return;
    }

    res.json({
        success: true,
        data: post,
    });
};

export const createPost = (req: Request, res: Response): void => {
    const { title, content, authorId, tags, published } = req.body;

    const newPost = postsService.create({
        title,
        content,
        authorId,
        tags,
        published,
    });

    if (!newPost) {
        res.status(400).json({
            success: false,
            message: 'Invalid author ID',
        });
        return;
    }

    res.status(201).json({
        success: true,
        data: newPost,
        message: 'Post created successfully',
    });
};

export const updatePost = (req: Request, res: Response): void => {
    const { id } = req.params;
    const updates = req.body;

    const updatedPost = postsService.update(id, updates);

    if (!updatedPost) {
        res.status(404).json({
            success: false,
            message: 'Post not found',
        });
        return;
    }

    res.json({
        success: true,
        data: updatedPost,
        message: 'Post updated successfully',
    });
};

export const deletePost = (req: Request, res: Response): void => {
    const { id } = req.params;
    const deleted = postsService.delete(id);

    if (!deleted) {
        res.status(404).json({
            success: false,
            message: 'Post not found',
        });
        return;
    }

    res.json({
        success: true,
        message: 'Post deleted successfully',
    });
};

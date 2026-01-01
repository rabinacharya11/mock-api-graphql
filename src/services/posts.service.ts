import { Post, CreatePostInput, UpdatePostInput } from '../models/post.model';
import { mockPosts } from '../data/posts.data';
import { usersService } from './users.service';
import { v4 as uuidv4 } from 'uuid';

class PostsService {
    private posts: Post[] = [...mockPosts];

    findAll(): Post[] {
        return this.posts;
    }

    findById(id: string): Post | undefined {
        return this.posts.find((post) => post.id === id);
    }

    findByAuthor(authorId: string): Post[] {
        return this.posts.filter((post) => post.authorId === authorId);
    }

    findPublished(): Post[] {
        return this.posts.filter((post) => post.published);
    }

    create(input: CreatePostInput): Post | null {
        const author = usersService.findById(input.authorId);

        if (!author) {
            return null;
        }

        const newPost: Post = {
            id: uuidv4(),
            title: input.title,
            content: input.content,
            authorId: input.authorId,
            authorName: author.name,
            tags: input.tags || [],
            published: input.published || false,
            views: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.posts.push(newPost);
        return newPost;
    }

    update(id: string, input: UpdatePostInput): Post | null {
        const postIndex = this.posts.findIndex((post) => post.id === id);

        if (postIndex === -1) {
            return null;
        }

        const updatedPost: Post = {
            ...this.posts[postIndex],
            ...input,
            updatedAt: new Date(),
        };

        this.posts[postIndex] = updatedPost;
        return updatedPost;
    }

    delete(id: string): boolean {
        const postIndex = this.posts.findIndex((post) => post.id === id);

        if (postIndex === -1) {
            return false;
        }

        this.posts.splice(postIndex, 1);
        return true;
    }
}

export const postsService = new PostsService();

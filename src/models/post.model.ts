export interface Post {
    id: string;
    title: string;
    content: string;
    authorId: string;
    authorName: string;
    tags: string[];
    published: boolean;
    views: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreatePostInput {
    title: string;
    content: string;
    authorId: string;
    tags?: string[];
    published?: boolean;
}

export interface UpdatePostInput {
    title?: string;
    content?: string;
    tags?: string[];
    published?: boolean;
}

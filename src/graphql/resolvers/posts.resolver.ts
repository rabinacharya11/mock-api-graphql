import { postsService } from '../../services/posts.service';

export const postResolvers = {
    Query: {
        posts: () => postsService.findAll(),
        post: (_: any, { id }: { id: string }) => postsService.findById(id),
        postsByAuthor: (_: any, { authorId }: { authorId: string }) =>
            postsService.findByAuthor(authorId),
        publishedPosts: () => postsService.findPublished(),
    },
    Mutation: {
        createPost: (_: any, { input }: any) => {
            const created = postsService.create(input);
            if (!created) {
                throw new Error('Invalid author ID');
            }
            return created;
        },
        updatePost: (_: any, { id, input }: any) => {
            const updated = postsService.update(id, input);
            if (!updated) {
                throw new Error('Post not found');
            }
            return updated;
        },
        deletePost: (_: any, { id }: { id: string }) => {
            return postsService.delete(id);
        },
    },
};

import { productsService } from '../../services/products.service';

export const productResolvers = {
    Query: {
        products: () => productsService.findAll(),
        product: (_: any, { id }: { id: string }) => productsService.findById(id),
        productsByCategory: (_: any, { category }: { category: string }) =>
            productsService.findByCategory(category),
        searchProducts: (_: any, { query }: { query: string }) =>
            productsService.search(query),
    },
    Mutation: {
        createProduct: (_: any, { input }: any) => {
            return productsService.create(input);
        },
        updateProduct: (_: any, { id, input }: any) => {
            const updated = productsService.update(id, input);
            if (!updated) {
                throw new Error('Product not found');
            }
            return updated;
        },
        deleteProduct: (_: any, { id }: { id: string }) => {
            return productsService.delete(id);
        },
    },
};

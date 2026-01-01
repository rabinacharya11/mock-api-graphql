import { Product, CreateProductInput, UpdateProductInput } from '../models/product.model';
import { mockProducts } from '../data/products.data';
import { v4 as uuidv4 } from 'uuid';

class ProductsService {
    private products: Product[] = [...mockProducts];

    findAll(): Product[] {
        return this.products;
    }

    findById(id: string): Product | undefined {
        return this.products.find((product) => product.id === id);
    }

    findByCategory(category: string): Product[] {
        return this.products.filter(
            (product) => product.category.toLowerCase() === category.toLowerCase()
        );
    }

    search(query: string): Product[] {
        const lowerQuery = query.toLowerCase();
        return this.products.filter(
            (product) =>
                product.name.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery)
        );
    }

    create(input: CreateProductInput): Product {
        const newProduct: Product = {
            id: uuidv4(),
            name: input.name,
            description: input.description,
            price: input.price,
            category: input.category,
            imageUrl: input.imageUrl,
            stock: input.stock,
            rating: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.products.push(newProduct);
        return newProduct;
    }

    update(id: string, input: UpdateProductInput): Product | null {
        const productIndex = this.products.findIndex((product) => product.id === id);

        if (productIndex === -1) {
            return null;
        }

        const updatedProduct: Product = {
            ...this.products[productIndex],
            ...input,
            updatedAt: new Date(),
        };

        this.products[productIndex] = updatedProduct;
        return updatedProduct;
    }

    delete(id: string): boolean {
        const productIndex = this.products.findIndex((product) => product.id === id);

        if (productIndex === -1) {
            return false;
        }

        this.products.splice(productIndex, 1);
        return true;
    }
}

export const productsService = new ProductsService();

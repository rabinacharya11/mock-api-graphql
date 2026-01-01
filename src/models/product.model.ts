export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl?: string;
    stock: number;
    rating: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateProductInput {
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl?: string;
    stock: number;
}

export interface UpdateProductInput {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    imageUrl?: string;
    stock?: number;
    rating?: number;
}

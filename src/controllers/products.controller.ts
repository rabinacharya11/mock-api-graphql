import { Request, Response } from 'express';
import { productsService } from '../services/products.service';

export const getAllProducts = (req: Request, res: Response): void => {
    const { category, search } = req.query;

    let products;

    if (category) {
        products = productsService.findByCategory(category as string);
    } else if (search) {
        products = productsService.search(search as string);
    } else {
        products = productsService.findAll();
    }

    res.json({
        success: true,
        data: products,
        count: products.length,
    });
};

export const getProductById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const product = productsService.findById(id);

    if (!product) {
        res.status(404).json({
            success: false,
            message: 'Product not found',
        });
        return;
    }

    res.json({
        success: true,
        data: product,
    });
};

export const createProduct = (req: Request, res: Response): void => {
    const { name, description, price, category, imageUrl, stock } = req.body;

    const newProduct = productsService.create({
        name,
        description,
        price,
        category,
        imageUrl,
        stock,
    });

    res.status(201).json({
        success: true,
        data: newProduct,
        message: 'Product created successfully',
    });
};

export const updateProduct = (req: Request, res: Response): void => {
    const { id } = req.params;
    const updates = req.body;

    const updatedProduct = productsService.update(id, updates);

    if (!updatedProduct) {
        res.status(404).json({
            success: false,
            message: 'Product not found',
        });
        return;
    }

    res.json({
        success: true,
        data: updatedProduct,
        message: 'Product updated successfully',
    });
};

export const deleteProduct = (req: Request, res: Response): void => {
    const { id } = req.params;
    const deleted = productsService.delete(id);

    if (!deleted) {
        res.status(404).json({
            success: false,
            message: 'Product not found',
        });
        return;
    }

    res.json({
        success: true,
        message: 'Product deleted successfully',
    });
};

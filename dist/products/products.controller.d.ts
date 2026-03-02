import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): Promise<({
        user: {
            email: string;
        };
    } & {
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    })[]>;
    findOne(id: string): Promise<{
        user: {
            email: string;
        };
    } & {
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
    create(body: any, req: any, file: Express.Multer.File): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
    update(id: string, body: any, file: Express.Multer.File): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
}

import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): Promise<{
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
    create(data: Prisma.ProductCreateInput): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
    update(id: number, data: Prisma.ProductUpdateInput): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        userId: number;
    }>;
}

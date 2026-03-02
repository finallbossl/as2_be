import { PrismaService } from '../prisma.service';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, items: {
        productId: number;
        quantity: number;
        price: number;
    }[]): Promise<{
        items: {
            id: number;
            price: number;
            quantity: number;
            productId: number;
            orderId: number;
        }[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    }>;
    findAll(userId: number): Promise<({
        items: ({
            product: {
                name: string;
                id: number;
                createdAt: Date;
                description: string;
                price: number;
                imageUrl: string | null;
                userId: number;
            };
        } & {
            id: number;
            price: number;
            quantity: number;
            productId: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    })[]>;
}

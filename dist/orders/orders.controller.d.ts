import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(body: any, req: any): Promise<{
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
    findAll(req: any): Promise<({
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

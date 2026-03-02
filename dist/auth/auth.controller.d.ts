import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: any): Promise<{
        id: number;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
    }>;
    login(body: any): Promise<{
        access_token: string;
        user: any;
    }>;
}

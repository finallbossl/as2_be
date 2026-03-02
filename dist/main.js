"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const dotenv = require("dotenv");
const path_1 = require("path");
dotenv.config({ path: (0, path_1.join)(process.cwd(), '.env') });
async function bootstrap() {
    console.log('--- Startup Debug ---');
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Loaded' : 'MISSING');
    console.log('---------------------');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useStaticAssets((0, path_1.join)(process.cwd(), 'uploads'), {
        prefix: '/uploads/',
    });
    console.log('Starting server on port 3000...');
    await app.listen(3000);
}
bootstrap();
//# sourceMappingURL=main.js.map
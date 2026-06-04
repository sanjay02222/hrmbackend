"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const app_module_1 = require("./app.module");
const dns = require("node:dns");
const cookieParser = require("cookie-parser");
const fs = require("fs");
const path_1 = require("path");
const paths_1 = require("./paths");
async function bootstrap() {
    dns.setDefaultResultOrder('ipv4first');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use(cookieParser());
    const uploadsDir = paths_1.UPLOADS_ROOT;
    const subDirs = ['employees', 'notices', 'admins', 'popups'];
    if (!fs.existsSync(uploadsDir)) {
        console.log('📁 Creating uploads directory...');
        fs.mkdirSync(uploadsDir);
    }
    subDirs.forEach(dir => {
        const fullPath = (0, path_1.join)(uploadsDir, dir);
        if (!fs.existsSync(fullPath)) {
            console.log(`📁 Creating uploads/${dir} directory...`);
            fs.mkdirSync(fullPath);
        }
    });
    const dataSource = app.get(typeorm_1.DataSource);
    try {
        console.log('🔍 Checking/patching database schema...');
        await dataSource.query(`
       ALTER TABLE employees
       ADD COLUMN IF NOT EXISTS branch VARCHAR(255) NOT NULL DEFAULT 'Kathmandu';
     `);
        await dataSource.query(`
       ALTER TABLE admins
       ADD COLUMN IF NOT EXISTS name VARCHAR(255),
       ADD COLUMN IF NOT EXISTS role VARCHAR(255) DEFAULT 'Branch Admin',
       ADD COLUMN IF NOT EXISTS branch VARCHAR(255),
       ADD COLUMN IF NOT EXISTS email VARCHAR(255),
       ADD COLUMN IF NOT EXISTS phone VARCHAR(50),
       ADD COLUMN IF NOT EXISTS photo TEXT;
     `);
        console.log('✅ Database schema check completed');
    }
    catch (error) {
        console.error('❌ Database schema patch failed:', error.message);
    }
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.enableCors({
        origin: true,
        credentials: true,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        allowedHeaders: 'Content-Type, Accept, Authorization',
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Global Eye HR Management API')
        .setDescription('API documentation for Global Eye HR Management System')
        .setVersion('1.0.0')
        .addTag('auth', 'Authentication endpoints')
        .addTag('employees', 'Employee management')
        .addTag('attendance', 'Attendance tracking')
        .addTag('leave-requests', 'Leave request management')
        .addTag('notices', 'Notice management')
        .addTag('ip-settings', 'IP address settings')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    const port = process.env.PORT || 3000;
    await app.listen(port, '0.0.0.0');
    console.log(`🚀 Application is running on: http://localhost:${port}`);
    console.log(`📚 Swagger documentation available at: http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map
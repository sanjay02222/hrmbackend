"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../../app.module");
const typeorm_1 = require("typeorm");
const admin_seed_1 = require("./admin.seed");
async function runSeeds() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const dataSource = app.get(typeorm_1.DataSource);
    try {
        const adminSeed = new admin_seed_1.AdminSeed(dataSource);
        await adminSeed.run();
        console.log('🎉 All seeds executed successfully!');
    }
    catch (error) {
        console.error('❌ Error running seeds:', error);
        process.exit(1);
    }
    finally {
        await app.close();
    }
}
runSeeds();
//# sourceMappingURL=seed-runner.js.map
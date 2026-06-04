import { DataSource } from "typeorm";
export declare class AdminSeed {
    private dataSource;
    constructor(dataSource: DataSource);
    run(): Promise<void>;
}

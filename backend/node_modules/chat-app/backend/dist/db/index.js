"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_postgres_1 = require("drizzle-orm/node-postgres");
const env_config_1 = __importDefault(require("@/config/env.config"));
const schemas_1 = require("./schemas");
const db = (0, node_postgres_1.drizzle)(env_config_1.default.DATABASE_URL, { schema: schemas_1.schema });
exports.default = db;

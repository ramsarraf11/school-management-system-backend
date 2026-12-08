import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv';
import path from 'path';
import { SequelizeStorage, Umzug } from 'umzug';
import { Logger } from '../utils/logger';

dotenv.config();

const DB_HOST = process.env.DB_HOST;
const DB_PORT = Number(process.env.DB_PORT);
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

const sequelize = new Sequelize({
  dialect: 'postgres',
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  models: [path.resolve(__dirname, '../models')],
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // important for Neon SSL
    },
  },
});

const runSeeders = async (): Promise<void> => {
  try {
    const seeder = new Umzug({
      migrations: { glob: path.resolve(__dirname, '../../src/seeders/*.js') },
      context: sequelize.getQueryInterface(),
      storage: new SequelizeStorage({ sequelize, tableName: 'SequelizeSeeders' }),
      logger: console,
    });
    await seeder.up();
    Logger.instance().log('Seeders executed successfully.');
  } catch (error) {
    Logger.instance().log(`Error running seeders: ${error}`);
    throw error;
  }
};

export const initializeDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    Logger.instance().log('Database connection has been established successfully.');

    // Ensure the default schema exists (a freshly reset Neon DB may not have one)
    await sequelize.query('CREATE SCHEMA IF NOT EXISTS public');

    await sequelize.sync({ alter: true });
    Logger.instance().log('All models were synchronized successfully.');

    await runSeeders();
  } catch (error) {
    Logger.instance().log(`Unable to initialize the database: ${error}`);
    throw error;
  }
};

export default sequelize;
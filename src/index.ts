import dotenv from 'dotenv';
dotenv.config();

import { app } from './app';
import sequelize, { initializeDB } from './config/database';
import { Logger } from './utils/logger';

const port = Number.parseInt(process.env.PORT ?? '', 10) || 3000;
const logger = Logger.instance();

const startServer = async (): Promise<void> => {
  logger.log('Starting server...');
  try {
    await initializeDB();
    logger.log('Database connected successfully.');

    const server = app.listen(port, '0.0.0.0', () => {
      logger.log(`🚀 Server is running at http://localhost:${port}`);
    });

    const gracefulShutdown = (signal: string) => {
      logger.log(`\n👋 ${signal} received. Shutting down gracefully...`);

      server.close(async () => {
        logger.log('HTTP server closed.');
        try {
          await sequelize.close();
          logger.log('Database connections closed.');
          process.exit(0);
        } catch (error) {
          logger.log(`❌ Error closing database connections: ${error}`);
          process.exit(1);
        }
      });

      setTimeout(() => {
        logger.log('⚠️ Could not close connections in time, forcefully shutting down.');
        process.exit(1);
      }, 10000).unref();
    };

    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

    process.on('unhandledRejection', (reason: unknown) => {
      const message = reason instanceof Error ? reason.message : String(reason);
      logger.log(`⚠️ Unhandled Rejection: ${message}`);
    });

    process.on('uncaughtException', (error: Error) => {
      logger.log(`💥 Uncaught Exception: ${error.message}`);
      logger.log(error.stack ?? 'No stack trace provided.');
      gracefulShutdown('uncaughtException');
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    logger.log(`❌ Failed to start server: ${message}`);
    process.exit(1);
  }
};
const z = 10;
startServer();

// This file is the entry point for the backend server. It initializes the database connection,
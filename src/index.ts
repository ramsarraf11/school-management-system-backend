import dotenv from 'dotenv';
dotenv.config();

import { app } from './app';
import sequelize, { initializeDB } from './config/database';
import { Logger } from './utils/logger';

const PORT = parseInt(process.env.PORT as string, 10) || 3000;
Logger.instance().log('Starting server...');

const startServer = async () => {
  try {
    await initializeDB();
    Logger.instance().log('Database connected successfully.');

    const server = app.listen(PORT, '0.0.0.0', () => {
      Logger.instance().log(`🚀 Server is running at http://localhost:${PORT}`);
    });

    const gracefulShutdown = async (signal: string) => {
      Logger.instance().log(`\n👋 ${signal} received. Shutting down gracefully...`);

      // Close HTTP server to stop accepting new connections
      server.close(async () => {
        Logger.instance().log('HTTP server closed.');
        try {
          // Close database connections safely
          await sequelize.close();
          Logger.instance().log('Database connections closed.');
          process.exit(0);
        } catch (error) {
          Logger.instance().log(`❌ Error closing database connections: ${error}`);
          process.exit(1);
        }
      });

      // Forcefully shutdown after 10 seconds if graceful shutdown is stalled
      setTimeout(() => {
        Logger.instance().log('⚠️ Could not close connections in time, forcefully shutting down.');
        process.exit(1);
      }, 10000).unref();
    };

    // System Signals
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

    // 4. Process-Level Error Handlers
    process.on('unhandledRejection', (reason: any) => {
      Logger.instance().log(`⚠️ Unhandled Rejection: ${reason?.message || reason}`);
      // In production, you might want to terminate the process on unhandled promise rejections
    });

    process.on('uncaughtException', (error: Error) => {
      Logger.instance().log(`💥 Uncaught Exception: ${error.message}`);
      Logger.instance().log(error.stack || 'No stack trace provided.');
      // Application state is compromised; shut down safely
      gracefulShutdown('uncaughtException');
    });

  } catch (error: any) {
    Logger.instance().log(`❌ Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
import dotenv from 'dotenv';
dotenv.config();

import { app } from './src/app';
import { initializeDB } from './src/config/database';
import { Logger } from './src/utils/logger';

const PORT = Number(process.env.PORT);

const startServer = async () => {
  try {

    Logger.instance().log("🔧 App Config ------------------");
    Logger.instance().log(`PORT: ${process.env.PORT}`);
    Logger.instance().log(`NODE_ENV: ${process.env.NODE_ENV}`);

    Logger.instance().log("\n📧 Email -----------------------");
    Logger.instance().log(`EMAIL_USER: ${process.env.EMAIL_USER}`);

    Logger.instance().log("\n🔑 JWT -------------------------");
    Logger.instance().log(`JWT_SECRET: ${process.env.JWT_SECRET}`);
    Logger.instance().log(`JWT_EXPIRES_IN: ${process.env.JWT_EXPIRES_IN}`);

    Logger.instance().log("\n📝 Logging ---------------------");
    Logger.instance().log(`LOG_LEVEL: ${process.env.LOG_LEVEL}`);

    Logger.instance().log("\n☁️ Cloudinary -----------------");
    Logger.instance().log(`CLOUDINARY_CLOUD_NAME: ${process.env.CLOUDINARY_CLOUD_NAME}`);
    Logger.instance().log(`CLOUDINARY_API_KEY: ${process.env.CLOUDINARY_API_KEY}`);
    Logger.instance().log(`CLOUDINARY_API_SECRET: ${process.env.CLOUDINARY_API_SECRET}`);
    Logger.instance().log(`CLOUDINARY_URL: ${process.env.CLOUDINARY_URL}`);

    Logger.instance().log("\n🗄️ Database -------------------");
    Logger.instance().log(`DB_HOST: ${process.env.DB_HOST}`);
    Logger.instance().log(`DB_PORT: ${process.env.DB_PORT}`);
    Logger.instance().log(`DB_USER: ${process.env.DB_USER}`);
    Logger.instance().log(`DB_NAME: ${process.env.DB_NAME}`);
    Logger.instance().log(`DB_PASSWORD: ${process.env.DB_PASSWORD}`);
    Logger.instance().log(`DATABASE_URL: ${process.env.DATABASE_URL}`);

    Logger.instance().log("--------------------------------");

    await initializeDB();
    Logger.instance().log('Database connected successfully!');

    app.listen(PORT, '0.0.0.0', () => {
      Logger.instance().log(`🚀 Server is running at http://localhost:${PORT}`);
    });


    // Graceful shutdown signals
    process.on('SIGINT', () => {
      Logger.instance().log('👋 SIGINT received. Shutting down gracefully...');
      process.exit(0);
    });

    process.on('exit', code => {
      Logger.instance().log(`👋 Process exited with code: ${code}`);
    });

    // Unhandled Promise Rejections
    process.on('unhandledRejection', (reason, promise) => {
      Logger.instance().log('⚠️ Unhandled Rejection!');
      promise.catch(error => {
        Logger.instance().log(`💥 Rejection reason: ${error?.message}`);
      });
    });

    // Uncaught Exceptions
    process.on('uncaughtException', (error) => {
      Logger.instance().log('💥 Uncaught Exception!');
      Logger.instance().log(`❌ ${error.message}`);
    });

  } catch (error: any) {
    Logger.instance().log(`❌ Failed to start server: ${error.message}`);
  }
};

startServer();
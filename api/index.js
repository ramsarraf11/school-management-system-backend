const { app } = require('../dist/app');
const { initializeDB } = require('../dist/config/database');

let databaseInitialization;

module.exports = async (req, res) => {
  try {
    databaseInitialization ??= initializeDB();
    await databaseInitialization;
  } catch (error) {
    databaseInitialization = undefined;
    console.error('Failed to initialize database for this request:', error);
    return res.status(503).json({
      status: 'ERROR',
      message: 'Database is unavailable',
    });
  }

  return app(req, res);
};

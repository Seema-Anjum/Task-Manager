const path = require('path');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const schema = require('./schema');

const dbPath = path.join(__dirname, '../../task_tracker.db');

let db = null;
const initializeDb = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    await db.exec(schema);
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
};

const dbPromise = initializeDb();
module.exports = dbPromise;

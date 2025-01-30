const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const setupTestDB = async () => {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  await mongoose.connect(uri);
  return mongod;
};

const clearTestDB = async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
};

const closeTestDB = async (mongod) => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongod.stop();
};

module.exports = {
  setupTestDB,
  clearTestDB,
  closeTestDB
};
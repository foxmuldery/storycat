const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10分钟过期

const cacheService = {
  set: (key, value) => {
    return cache.set(key, value);
  },

  get: (key) => {
    return cache.get(key);
  },

  del: (key) => {
    return cache.del(key);
  },

  flush: () => {
    return cache.flushAll();
  }
};

module.exports = cacheService;
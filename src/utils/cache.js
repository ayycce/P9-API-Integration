const NodeCache = require('node-cache');

// TTL (Time To Live) default 60 detik. 
// checkperiod: seberapa sering ngecek data kadaluarsa
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

module.exports = cache;
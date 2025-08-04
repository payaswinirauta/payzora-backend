const db = require("../db");

const getAllProducts = (callback) => {
  db.query("SELECT * FROM products", callback);
};

module.exports = {
  getAllProducts,
};

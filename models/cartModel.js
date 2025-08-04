const db = require("../db");

const getAllCartItems = (callback) => {
  db.query("SELECT * FROM cart", callback);
};

const addToCart = (product_id, quantity, callback) => {
  db.query(
    "INSERT INTO cart (product_id, quantity) VALUES (?, ?)",
    [product_id, quantity],
    callback
  );
};

const deleteFromCart = (id, callback) => {
  db.query("DELETE FROM cart WHERE id = ?", [id], callback);
};

module.exports = {
  getAllCartItems,
  addToCart,
  deleteFromCart,
};


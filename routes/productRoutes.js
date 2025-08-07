const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/products", productController.listProducts);
router.get("/products/add", productController.showAddForm);
router.post("/products/add", productController.addProduct);
router.get("/products/edit/:id", productController.showEditForm);
router.post("/products/edit/:id", productController.updateProduct);
router.get("/products/delete/:id", productController.deleteProduct);

module.exports = router;

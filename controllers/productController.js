const { Op } = require("sequelize");
const Product = require("../models/productModel");
const Category = require("../models/categoryModel");

exports.listProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows: products } = await Product.findAndCountAll({
      include: [Category],
      limit,
      offset,
      order: [["id", "ASC"]],
    });

    const totalPages = Math.ceil(count / limit);

    res.render("products/list", {
      products,
      currentPage: page,
      totalPages,
      hasPrevious: page > 1,
      hasNext: page < totalPages,
    });
  } catch (error) {
    req.flash("error_msg", "Error fetching products");
    res.redirect("/");
  }
};

exports.showAddForm = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.render("products/add", { categories });
  } catch (error) {
    req.flash("error_msg", "Error fetching categories");
    res.redirect("/products");
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, categoryId } = req.body;
    await Product.create({ name, categoryId });
    req.flash("success_msg", "Product added successfully");
    res.redirect("/products");
  } catch (error) {
    req.flash("error_msg", "Error adding product");
    res.redirect("/products/add");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    const categories = await Category.findAll();

    if (!product) {
      req.flash("error_msg", "Product not found");
      return res.redirect("/products");
    }

    res.render("products/edit", { product, categories });
  } catch (error) {
    req.flash("error_msg", "Error fetching product");
    res.redirect("/products");
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, categoryId } = req.body;
    await Product.update(
      { name, categoryId },
      { where: { id: req.params.id } }
    );
    req.flash("success_msg", "Product updated successfully");
    res.redirect("/products");
  } catch (error) {
    req.flash("error_msg", "Error updating product");
    res.redirect(`/products/edit/${req.params.id}`);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.destroy({ where: { id: req.params.id } });
    req.flash("success_msg", "Product deleted successfully");
    res.redirect("/products");
  } catch (error) {
    req.flash("error_msg", "Error deleting product");
    res.redirect("/products");
  }
};

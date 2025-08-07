const Category = require("../models/categoryModel");

exports.listCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.render("categories/list", { categories });
  } catch (error) {
    req.flash("error_msg", "Error fetching categories");
    res.redirect("/");
  }
};

exports.showAddForm = (req, res) => {
  res.render("categories/add");
};

exports.addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    await Category.create({ name });
    req.flash("success_msg", "Category added successfully");
    res.redirect("/categories");
  } catch (error) {
    req.flash("error_msg", "Error adding category");
    res.redirect("/categories/add");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      req.flash("error_msg", "Category not found");
      return res.redirect("/categories");
    }
    res.render("categories/edit", { category });
  } catch (error) {
    req.flash("error_msg", "Error fetching category");
    res.redirect("/categories");
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    await Category.update({ name }, { where: { id: req.params.id } });
    req.flash("success_msg", "Category updated successfully");
    res.redirect("/categories");
  } catch (error) {
    req.flash("error_msg", "Error updating category");
    res.redirect(`/categories/edit/${req.params.id}`);
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.destroy({ where: { id: req.params.id } });
    req.flash("success_msg", "Category deleted successfully");
    res.redirect("/categories");
  } catch (error) {
    req.flash("error_msg", "Error deleting category");
    res.redirect("/categories");
  }
};

exports.listCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.render("categories/list", {
      categories,
      success_msg: req.flash("success_msg"),
      error_msg: req.flash("error_msg"),
    });
  } catch (error) {
    req.flash("error_msg", "Error fetching categories");
    res.redirect("/");
  }
};

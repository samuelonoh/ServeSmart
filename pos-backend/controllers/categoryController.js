const Category = require("../models/categoryModel");
const createHttpError = require("http-errors");

const addCategory = async (req, res, next) => {
  try {
    const { name, icon, bgColor } = req.body;
    if (!name) return next(createHttpError(400, "Category name required!"));
    const exists = await Category.findOne({ name });
    if (exists) return next(createHttpError(400, "Category already exists!"));
    const category = new Category({ name, icon, bgColor });
    await category.save();
    res.status(201).json({ success: true, message: "Category added!", data: category });
  } catch (error) { next(error); }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, data: categories });
  } catch (error) { next(error); }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, icon, bgColor } = req.body;
    const category = await Category.findByIdAndUpdate(id, { name, icon, bgColor }, { new: true });
    if (!category) return next(createHttpError(404, "Category not found!"));
    res.status(200).json({ success: true, message: "Category updated!", data: category });
  } catch (error) { next(error); }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);
    if (!category) return next(createHttpError(404, "Category not found!"));
    res.status(200).json({ success: true, message: "Category deleted!" });
  } catch (error) { next(error); }
};

module.exports = { addCategory, getCategories, updateCategory, deleteCategory };

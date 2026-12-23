const Dish = require("../models/dishModel");
const createHttpError = require("http-errors");

const addDish = async (req, res, next) => {
  try {
    const { name, price, category, image, description } = req.body;
    if (!name || !price || !category) return next(createHttpError(400, "Missing required fields!"));
    const dish = new Dish({ name, price, category, image, description });
    await dish.save();
    res.status(201).json({ success: true, message: "Dish added!", data: dish });
  } catch (error) { next(error); }
};

const getDishes = async (req, res, next) => {
  try {
    const dishes = await Dish.find().populate("category");
    res.status(200).json({ success: true, data: dishes });
  } catch (error) { next(error); }
};

const updateDish = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, price, category, image, description } = req.body;
    const dish = await Dish.findByIdAndUpdate(id, { name, price, category, image, description }, { new: true });
    if (!dish) return next(createHttpError(404, "Dish not found!"));
    res.status(200).json({ success: true, message: "Dish updated!", data: dish });
  } catch (error) { next(error); }
};

const deleteDish = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dish = await Dish.findByIdAndDelete(id);
    if (!dish) return next(createHttpError(404, "Dish not found!"));
    res.status(200).json({ success: true, message: "Dish deleted!" });
  } catch (error) { next(error); }
};

module.exports = { addDish, getDishes, updateDish, deleteDish };

import Product from "../models/Product.js";

export const addProduct = async (req, res) => {
  try {
    const { name, price, description, image, farmerId } = req.body;
    const product = await Product.create({ name, price, description, image, farmer: farmerId });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllProducts = async (req, res) => {
  try { 
    const products = await Product.find().populate("farmer", "name");
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

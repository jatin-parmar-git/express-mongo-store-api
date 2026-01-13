const Product = require('../models/Product');

const getAllProductsStatic = async(req, res) => {
    // throw new Error('testing error handler'); // This will trigger the error handler middleware
    const products = await Product.find({featured: true});
    res.status(200).json({products, nbhits:products.length});
}

const getAllProducts = async (req, res) => {
    const products = await Product.find(req.query);
    res.status(200).json({products, nbhits:products.length});
}

module.exports = {
    getAllProducts,
    getAllProductsStatic,
}
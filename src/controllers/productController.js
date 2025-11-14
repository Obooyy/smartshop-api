const Product = require('../models/Product');

// Get all products for user
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ user_id: req.user.userId })
      .populate('category_id', 'title')
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Create product
exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, quantity, image, category_id } = req.body;

    const product = await Product.create({
      title,
      description,
      price,
      quantity,
      image: image || null,
      category_id: category_id || null,
      user_id: req.user.userId
    });

    await product.populate('category_id', 'title');
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, quantity, image, category_id } = req.body;

    const product = await Product.findOneAndUpdate(
      { _id: id, user_id: req.user.userId },
      { title, description, price, quantity, image: image || null, category_id: category_id || null },
      { new: true, runValidators: true }
    ).populate('category_id', 'title');

    if (!product) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOneAndDelete({ 
      _id: id, 
      user_id: req.user.userId 
    });

    if (!product) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    res.json({ message: 'Produit supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};
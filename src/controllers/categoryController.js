const Category = require('../models/Category');
const Product = require('../models/Product');

// Get all categories for user
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ user_id: req.user.userId })
      .sort({ createdAt: -1 });
    
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Create category
exports.createCategory = async (req, res) => {
  try {
    const { title, description, image } = req.body;

    const category = await Category.create({
      title,
      description,
      image: image || null,
      user_id: req.user.userId
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Update category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image } = req.body;

    const category = await Category.findOneAndUpdate(
      { _id: id, user_id: req.user.userId },
      { title, description, image: image || null },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Catégorie non trouvée' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Delete category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if category has products
    const productsCount = await Product.countDocuments({ 
      category_id: id, 
      user_id: req.user.userId 
    });
    
    if (productsCount > 0) {
      return res.status(400).json({ 
        message: `Impossible de supprimer : ${productsCount} produit(s) utilisent cette catégorie` 
      });
    }

    const category = await Category.findOneAndDelete({ 
      _id: id, 
      user_id: req.user.userId 
    });

    if (!category) {
      return res.status(404).json({ message: 'Catégorie non trouvée' });
    }

    res.json({ message: 'Catégorie supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};
import Product from '../models/Product.js';
import mongoose from 'mongoose';
import Movement from '../models/Movement.js';

// Crear producto
export const createProduct = async (req, res) => {
  try {
    const { name, category, brand, type, minStock } = req.body;

    if (!name || !category || !brand || minStock === undefined) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    const product = new Product({
      name,
      category,
      brand,
      type,
      minStock
    });

    await product.save();

    res.status(201).json({
      message: 'Producto creado correctamente',
      product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Listar productos
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID inválido' });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    // Regla 1: no borrar si hay stock
    if (product.stock > 0) {
      return res.status(400).json({
        message: 'No se puede eliminar un producto con stock'
      });
    }

    // Regla 2: no borrar si hay movimientos
    const movementsCount = await Movement.countDocuments({ product: id });

    if (movementsCount > 0) {
      return res.status(400).json({
        message: 'No se puede eliminar un producto con movimientos registrados'
      });
    }

    await product.deleteOne();

    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Productos con stock bajo
export const getLowStockProducts = async (req, res) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ['$stock', '$minStock'] }
    });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

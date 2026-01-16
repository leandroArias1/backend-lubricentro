import mongoose from 'mongoose';
import Movement from '../models/Movement.js';
import Product from '../models/Product.js';

export const createMovement = async (req, res) => {
  try {
    const { productId, type, quantity, note } = req.body;

    // 1. Validaciones básicas
    if (!productId || !type || !quantity) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'ID de producto inválido' });
    }

    if (quantity <= 0) {
      return res.status(400).json({ message: 'La cantidad debe ser mayor a 0' });
    }

    // 2. Buscar producto
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    // 3. Validar salida sin stock
    if (type === 'salida' && product.stock < quantity) {
      return res.status(400).json({
        message: 'Stock insuficiente para realizar la salida'
      });
    }

    // 4. Crear movimiento
    const movement = new Movement({
      product: productId,
      type,
      quantity,
      note
    });

    await movement.save();

    // 5. Actualizar stock
    if (type === 'entrada') {
      product.stock += quantity;
    } else if (type === 'salida') {
      product.stock -= quantity;
    }

    await product.save();

    // 6. Respuesta
    res.status(201).json({
      message: 'Movimiento registrado correctamente',
      movement,
      newStock: product.stock
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

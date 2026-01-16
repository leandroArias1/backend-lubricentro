import mongoose from 'mongoose';

const movementSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    type: {
      type: String,
      required: true,
      enum: ['entrada', 'salida']
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    note: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Movement = mongoose.model('Movement', movementSchema);

export default Movement;

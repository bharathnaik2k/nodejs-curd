const mongoose = require('mongoose');

// Define Product schema
const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a product name'],
        },
        price: {
            type: Number,
            required: [true, 'Please add a product price'],
        },
        description: {
            type: String,
            default: '',
        },
        image: {
            type: String,
            default: '',
        },
    },
    {
        // Mongoose will automatically add createdAt and updatedAt timestamps
        timestamps: true,
    }
);

// Create model based on schema
const Product = mongoose.model('Product', productSchema);

module.exports = Product;

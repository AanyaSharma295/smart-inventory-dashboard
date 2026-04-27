const express = require('express');
const cors = require('cors');
const path = require('path');
const productController = require('./productController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, '../client')));

// API routes
app.get('/products', productController.getAllProducts);
app.post('/products', productController.addProduct);
app.put('/products/:id/stock', productController.updateStock); // Optional enhancement

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

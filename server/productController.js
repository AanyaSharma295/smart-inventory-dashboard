const db = require('./db');

const getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products ORDER BY last_updated DESC');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

const addProduct = async (req, res) => {
    const { name, stock, threshold } = req.body;

    if (!name || stock === undefined || threshold === undefined) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    if (stock < 0 || threshold < 0) {
        return res.status(400).json({ error: 'Stock and threshold must be >= 0' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO products (name, stock, threshold) VALUES (?, ?, ?)',
            [name, stock, threshold]
        );
        
        const [newProductRows] = await db.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
        res.status(201).json(newProductRows[0]);
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ error: 'Failed to add product' });
    }
};

const updateStock = async (req, res) => {
    const { id } = req.params;
    const { stock } = req.body;

    if (stock === undefined || stock < 0) {
        return res.status(400).json({ error: 'Valid stock value is required (>= 0)' });
    }

    try {
        await db.query('UPDATE products SET stock = ? WHERE id = ?', [stock, id]);
        res.json({ message: 'Stock updated successfully' });
    } catch (error) {
        console.error('Error updating stock:', error);
        res.status(500).json({ error: 'Failed to update stock' });
    }
};

module.exports = {
    getAllProducts,
    addProduct,
    updateStock
};

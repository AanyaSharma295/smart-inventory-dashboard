document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('inventory-body');
    const loadingMessage = document.getElementById('loading-message');
    const table = document.getElementById('inventory-table');
    const form = document.getElementById('add-product-form');
    const formMessage = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    
    // Dashboard elements
    const totalProductsEl = document.getElementById('total-products');
    const lowStockCountEl = document.getElementById('low-stock-count');

    const API_URL = 'http://localhost:3000/products';

    // Fetch and render data
    const loadInventory = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Failed to fetch data');
            
            const products = await response.json();
            renderTable(products);
            updateDashboard(products);
            
            loadingMessage.style.display = 'none';
            table.style.display = 'table';
        } catch (error) {
            console.error('Error:', error);
            loadingMessage.innerHTML = `<span class="material-symbols-outlined" style="color: var(--danger-color); font-size: 2rem;">error</span><p style="color: var(--danger-color)">Error loading data. Is the backend running?</p>`;
            alert('Failed to load inventory data from the server.');
        }
    };

    // Calculate business logic
    const processProductData = (product) => {
        const isLowStock = product.stock < product.threshold;
        return {
            ...product,
            status: isLowStock ? 'LOW STOCK' : 'OK',
            suggestedRestock: product.threshold * 2,
            isLowStock
        };
    };

    // Update Dashboard counts
    const updateDashboard = (products) => {
        const processed = products.map(processProductData);
        totalProductsEl.textContent = processed.length;
        const lowStockCount = processed.filter(p => p.isLowStock).length;
        lowStockCountEl.textContent = lowStockCount;
        if(lowStockCount > 0) {
            lowStockCountEl.style.color = 'var(--danger-color)';
        } else {
            lowStockCountEl.style.color = 'var(--primary-color)';
        }
    };

    // Render table rows
    const renderTable = (products) => {
        tableBody.innerHTML = '';
        
        if (products.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 2rem;">No products found. Add one on the left!</td></tr>';
            return;
        }

        products.forEach(product => {
            const processed = processProductData(product);
            const tr = document.createElement('tr');
            
            if (processed.isLowStock) {
                tr.classList.add('row-low-stock');
            }

            const formattedDate = new Date(product.last_updated).toLocaleString();

            tr.innerHTML = `
                <td>
                    <div style="font-weight: 500; color: var(--text-main);">${processed.name}</div>
                </td>
                <td>
                    <div style="font-weight: 600;">${processed.stock}</div>
                </td>
                <td style="color: var(--text-muted);">${processed.threshold}</td>
                <td><span class="${processed.isLowStock ? 'status-low' : 'status-ok'}">${processed.status}</span></td>
                <td><div style="font-weight: 600; color: ${processed.isLowStock ? 'var(--danger-color)' : 'inherit'};">${processed.suggestedRestock}</div></td>
                <td style="color: var(--text-muted); font-size: 0.875rem;">${formattedDate}</td>
                <td>
                    <div class="stock-update-container">
                        <input type="number" min="0" class="stock-update-input" id="update-stock-${product.id}" value="${product.stock}">
                        <button class="btn-primary btn-small" onclick="updateStock(${product.id})">Update Stock</button>
                    </div>
                </td>
            `;
            
            tableBody.appendChild(tr);
        });
    };

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const stock = parseInt(document.getElementById('stock').value, 10);
        const threshold = parseInt(document.getElementById('threshold').value, 10);

        // Input Validation
        if (!name) {
            showFormMessage('Product Name is required', 'error');
            return;
        }
        if (stock < 0) {
            showFormMessage('Stock must be 0 or greater', 'error');
            return;
        }
        if (threshold < 0) {
            showFormMessage('Threshold must be 0 or greater', 'error');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="material-symbols-outlined rotating">sync</span> Adding...';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, stock, threshold })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to add product');
            }

            // Success
            showFormMessage('Product added successfully!', 'success');
            form.reset();
            await loadInventory(); // Reload data
            
        } catch (error) {
            console.error('Error:', error);
            showFormMessage(error.message, 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="material-symbols-outlined">add</span> Add Product';
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 3000);
        }
    });

    const showFormMessage = (msg, type) => {
        formMessage.textContent = msg;
        formMessage.className = `message ${type}`;
    };

    // Global function for update stock button
    window.updateStock = async (id) => {
        const stockInput = document.getElementById(`update-stock-${id}`);
        const newStock = parseInt(stockInput.value, 10);

        if (isNaN(newStock) || newStock < 0) {
            alert('Please enter a valid stock number (0 or greater).');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}/stock`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ stock: newStock })
            });

            if (!response.ok) throw new Error('Failed to update stock');
            
            await loadInventory(); // Reload to refresh everything
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to update stock');
        }
    };

    // Initial load
    loadInventory();
});

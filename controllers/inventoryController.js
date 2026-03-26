let inventory = require('../model/inventoryData');

const generateId = () => {
    if (inventory.length === 0) return 1;
    const ids = inventory.map(item => item.id);
    return Math.max(...ids) + 1;
};

const createItem = (req, res) => {
    const { name, category, quantity, price } = req.body;
    
    const newItem = {
        id: generateId(),
        name: name.trim(),
        category: category.trim(),
        quantity,
        price
    };

    inventory.push(newItem);

    res.status(201).json({
        success: true,
        message: "Item created successfully",
        data: newItem
    });
};

const getAllItems = (req, res) => {
    const { category, quantity, search } = req.query;
    
    let filteredInventory = [...inventory];

    if (category) {
        filteredInventory = filteredInventory.filter(item => 
            item.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (quantity) {
        filteredInventory = filteredInventory.filter(item => 
            item.quantity === parseInt(quantity, 10)
        );
    }

    if (search) {
        filteredInventory = filteredInventory.filter(item => 
            item.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    res.status(200).json({
        success: true,
        message: "Items retrieved successfully",
        data: filteredInventory
    });
};

const getItemById = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Item retrieved successfully",
        data: item
    });
};

const updateItem = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = inventory.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    const { name, category, quantity, price } = req.body;

    const updatedItem = {
        ...inventory[index],
        ...(name && { name: name.trim() }),
        ...(category && { category: category.trim() }),
        ...(quantity !== undefined && { quantity }),
        ...(price !== undefined && { price })
    };

    inventory[index] = updatedItem;

    res.status(200).json({
        success: true,
        message: "Item updated successfully",
        data: updatedItem
    });
};

const deleteItem = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = inventory.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    inventory.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Item deleted successfully"
    });
};

module.exports = {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem
};

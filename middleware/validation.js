const validateCreateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ success: false, message: "Valid name is required" });
    }
    if (!category || typeof category !== 'string' || category.trim() === '') {
        return res.status(400).json({ success: false, message: "Valid category is required" });
    }
    if (quantity === undefined || typeof quantity !== 'number' || quantity < 0) {
        return res.status(400).json({ success: false, message: "Valid positive quantity is required" });
    }
    if (price === undefined || typeof price !== 'number' || price < 0) {
        return res.status(400).json({ success: false, message: "Valid positive price is required" });
    }

    next();
};

const validateUpdateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;

    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
        return res.status(400).json({ success: false, message: "Valid name is required" });
    }
    if (category !== undefined && (typeof category !== 'string' || category.trim() === '')) {
        return res.status(400).json({ success: false, message: "Valid category is required" });
    }
    if (quantity !== undefined && (typeof quantity !== 'number' || quantity < 0)) {
        return res.status(400).json({ success: false, message: "Valid positive quantity is required" });
    }
    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
        return res.status(400).json({ success: false, message: "Valid positive price is required" });
    }

    next();
};

module.exports = {
    validateCreateItem,
    validateUpdateItem
};

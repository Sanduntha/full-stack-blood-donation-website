const Inventory = require('../models/Inventory');

exports.getInventory = async (req, res) => {
    try {
        const inventory = await Inventory.findAll();
        res.json(inventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addInventory = async (req, res) => {
    try {
        const { blood_group, quantity, storage_area, date_of_storage, expiry_date } = req.body;

        // Check if batch exists (optional, simplified here to just add new entry)
        // Or update existing if same group? For now, let's just create new entries or update if logic requires.
        // Let's assume we update if exists?? No, prompt says "deposits available along with associated details... date of storage". 
        // So multiple entries for same group is possible (batches).

        const newInventory = await Inventory.create({
            blood_group,
            quantity,
            storage_area,
            date_of_storage,
            expiry_date
        });

        res.json(newInventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateInventory = async (req, res) => {
    try {
        const { quantity, storage_area } = req.body;
        let inventory = await Inventory.findByPk(req.params.id);

        if (!inventory) return res.status(404).json({ msg: 'Inventory item not found' });

        inventory.quantity = quantity;
        if (storage_area) inventory.storage_area = storage_area;

        await inventory.save();
        res.json(inventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

const express = require('express');
const Joi = require('joi');

const app = express();
app.use(express.json()); // to read JSON bodies

const ships = [];
let currentId = 1; // to generate unique IDs for ships

// Joi validation schema for ship data
const shipSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    dateTime: Joi.string().isoDate().optional()
});

// GET /ships - list all ships
app.get('/ships', (req, res) => {
    res.json(ships);
});

// POST /ships - add new ship
app.post('/ships', (req, res) => {
    const { error, value } = shipSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    const newShip = {
        id: currentId++,
        name: value.name,
        email: value.email,
        dateTime: value.dateTime || new Date().toISOString()
    };

    ships.push(newShip);
    res.status(201).json(newShip);
});

// GET /ships/:id - get ship by ID
app.get('/ships/:id', (req, res) => {
    const id = Number(req.params.id);
    const ship = ships.find(s => s.id === id);
    if (!ship) {
        return res.status(404).json({ message: 'Ship not found' });
    }
    res.json(ship);
});

// PUT /ships/:id - update ship by ID
app.put('/ships/:id', (req, res) => {
    const id = Number(req.params.id);
    const ship = ships.find(s => s.id === id);
    if (!ship) {
        return res.status(404).json({ message: 'Ship not found' });
    }

    const { error, value } = shipSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    ship.name = value.name;
    ship.email = value.email;
    ship.dateTime = value.dateTime || ship.dateTime;

    res.json(ship);
});

// DELETE /ships/:id - delete ship by ID
app.delete('/ships/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = ships.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Ship not found' });
    }

    ships.splice(index, 1);
    res.json({ message: 'Ship deleted successfully' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

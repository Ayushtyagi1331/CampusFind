import Item from '../models/Item.js';

export async function getItems(req, res) {
  try {
    const filter = {};
    if (req.query.type && ['LOST', 'FOUND'].includes(req.query.type.toUpperCase())) {
      filter.type = req.query.type.toUpperCase();
    }
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch reports' });
  }
}

export async function getItemById(req, res) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
}

export async function createItem(req, res) {
  try {
    const { title, description, type, category, location, eventDate } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Item title is required' });
    if (!['LOST', 'FOUND'].includes(type)) {
      return res.status(400).json({ message: 'Type must be LOST or FOUND' });
    }

    const item = await Item.create({
      title, description, type, category, location,
      eventDate: eventDate || null
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not create report' });
  }
}

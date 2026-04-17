import express from 'express';
import Contact from '../models/Contact.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

// Get all contacts (protected)
router.get('/contacts', adminAuth, async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
});

// Get contact stats (protected)
router.get('/stats', adminAuth, async (req, res, next) => {
  try {
    const totalContacts = await Contact.countDocuments();
    const recentContacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalContacts,
      recentContacts,
    });
  } catch (error) {
    next(error);
  }
});

// Delete contact by ID (protected)
router.delete('/contacts/:id', adminAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;

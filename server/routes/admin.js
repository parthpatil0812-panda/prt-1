import express from 'express';
import { getAllContacts, getTotalContacts, getRecentContacts, deleteContact } from '../config/db.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

// Get all contacts (protected)
router.get('/contacts', adminAuth, (req, res, next) => {
  try {
    const contacts = getAllContacts();
    res.status(200).json({ count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
});

// Get contact stats (protected)
router.get('/stats', adminAuth, (req, res, next) => {
  try {
    const totalContacts = getTotalContacts();
    const recentContacts = getRecentContacts(5);

    res.status(200).json({
      totalContacts,
      recentContacts,
    });
  } catch (error) {
    next(error);
  }
});

// Delete contact by ID (protected)
router.delete('/contacts/:id', adminAuth, (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = deleteContact(id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;

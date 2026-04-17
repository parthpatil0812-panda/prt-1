import { addContact, getAllContacts } from '../config/db.js';

export const createContact = (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please provide name, email, and message.' });
    }

    if (!name.trim()) {
      return res.status(400).json({ error: 'Name cannot be empty.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({ error: 'Message must contain at least 10 characters.' });
    }

    const contact = addContact({ name: name.trim(), email: email.trim(), message: message.trim() });
    res.status(201).json({ message: 'Message saved successfully', data: contact });
  } catch (error) {
    next(error);
  }
};

export const getContacts = (req, res, next) => {
  try {
    const contacts = getAllContacts();
    res.status(200).json({ count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
};

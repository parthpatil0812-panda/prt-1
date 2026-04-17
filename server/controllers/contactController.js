import Contact from '../models/Contact.js';

export const createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please provide name, email, and message.' });
    }

    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Message saved successfully', data: contact });
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
};

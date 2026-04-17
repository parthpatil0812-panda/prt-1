// In-memory storage for contacts
let contacts = [];
let nextId = 1;

export const addContact = (contactData) => {
  const contact = {
    _id: String(nextId++),
    ...contactData,
    createdAt: new Date(),
  };
  contacts.push(contact);
  return contact;
};

export const getAllContacts = () => {
  return contacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const getContactById = (id) => {
  return contacts.find(c => c._id === id);
};

export const deleteContact = (id) => {
  const index = contacts.findIndex(c => c._id === id);
  if (index === -1) return null;
  const contact = contacts[index];
  contacts.splice(index, 1);
  return contact;
};

export const getTotalContacts = () => {
  return contacts.length;
};

export const getRecentContacts = (limit = 5) => {
  return contacts.slice(0, limit);
};

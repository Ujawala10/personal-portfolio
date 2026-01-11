const fs = require('fs');
const path = require('path');

exports.submitContact = (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const dataPath = path.join(__dirname, '../data/contacts.json');
  const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    date: new Date()
  };

  contacts.push(newContact);
  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));

  res.status(201).json({ message: "Message sent successfully" });
};

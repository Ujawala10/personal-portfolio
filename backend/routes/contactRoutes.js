const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Path to contacts JSON file
const dataPath = path.join(__dirname, '../data/contacts.json');

// ===== GET route (test if route works) =====
router.get('/', (req, res) => {
  res.send('Contact route is working');
});

// ===== POST route (submit contact form) =====
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Read existing contacts
  let contacts = [];
  if (fs.existsSync(dataPath)) {
    const fileData = fs.readFileSync(dataPath, 'utf-8');
    contacts = fileData ? JSON.parse(fileData) : [];
  }

  // Create new contact
  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    date: new Date()
  };

  // Add to array and save
  contacts.push(newContact);
  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));

  // Send response
  res.status(201).json({ message: "Message sent successfully" });
});

module.exports = router;

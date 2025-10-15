// routes/index.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Contact Manager API 👋',
    endpoints: {
      listAll: '/api/contacts',
      searchByLastName: '/api/contacts/search?lastname=Smith',
      createContact: '/api/contacts (POST)',
      updateContact: '/api/contacts/:id (PUT)',
      deleteContact: '/api/contacts/:id (DELETE)'
    }
  });
});

module.exports = router;

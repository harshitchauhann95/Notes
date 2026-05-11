const express = require('express');
const router = express.Router();
const subjects = require('../data/subjects.json');

// Get all subjects
router.get('/', (req, res) => {
  const { semester, type } = req.query;
  let filteredSubjects = subjects;

  if (semester) {
    filteredSubjects = filteredSubjects.filter(sub => sub.semester === parseInt(semester));
  }
  
  if (type) {
    filteredSubjects = filteredSubjects.filter(sub => sub.type.toLowerCase() === type.toLowerCase());
  }

  res.json(filteredSubjects);
});

// Get subject by ID
router.get('/:id', (req, res) => {
  const subject = subjects.find(sub => sub.id === req.params.id);
  if (subject) {
    res.json(subject);
  } else {
    res.status(404).json({ message: 'Subject not found' });
  }
});

module.exports = router;

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const subjectRoutes = require('./routes/subjectRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/subjects', subjectRoutes);

app.get('/', (req, res) => {
  res.send('LPU Notes Hub API is running...');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

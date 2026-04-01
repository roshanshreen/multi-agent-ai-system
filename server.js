require('dotenv').config(); // ✅ ADD THIS

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.send('API is working 🚀');
});

const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks', taskRoutes);

const agentRoutes = require('./routes/agentRoutes');
app.use('/chat', agentRoutes);

const Event = require('./models/event');

app.get('/events', async (req, res) => {
  const events = await Event.find();
  res.json(events);
});
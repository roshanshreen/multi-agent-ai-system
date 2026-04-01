const express = require('express');
const router = express.Router();

const { handleChat } = require('../controllers/agentController');

// ✅ POST route (main)
router.post('/', handleChat);

// ✅ GET test route (optional)
router.get('/test', (req, res) => {
  res.json({ message: "Chat route working ✅" });
});

// ✅ ADD THIS HERE 👇
router.get('/simulate', async (req, res) => {
  const { handleChat } = require('../controllers/agentController');

  req.body = { message: "Add task to learn AI" };

  await handleChat(req, res);
});

module.exports = router;

router.get('/test-event', async (req, res) => {
  const { createEvent } = require('../agents/calendarAgent');

  const result = await createEvent("Team meeting tomorrow");

  res.json({ reply: result });
});

router.get('/test-event', async (req, res) => {
  const { createEvent } = require('../agents/calendarAgent');

  const result = await createEvent("Team meeting tomorrow");

  res.json({ reply: result });
});

router.get('/simulate-workflow', async (req, res) => {
  const { handleChat } = require('../controllers/agentController');

  req.body = { message: "Schedule meeting and prepare" };

  await handleChat(req, res);
});
const { createTask } = require('../agents/taskAgent');
const { createEvent } = require('../agents/calendarAgent');

exports.handleChat = async (req, res) => {
  const message = req.body.message.toLowerCase();

  // 🔥 Multi-step workflow
  if (message.includes('meeting') && message.includes('prepare')) {

    await createEvent(req.body.message);
    await createTask("Prepare for meeting");

    return res.json({
      reply: "✅ Meeting scheduled + preparation task created"
    });
  }

  // Task agent
  if (message.includes('task')) {
    const result = await createTask(req.body.message);
    return res.json({ reply: result });
  }

  // Calendar agent
  if (message.includes('meeting') || message.includes('schedule')) {
    const result = await createEvent(req.body.message);
    return res.json({ reply: result });
  }

  res.json({
    reply: "🤖 Try: 'Schedule meeting and prepare'"
  });
};
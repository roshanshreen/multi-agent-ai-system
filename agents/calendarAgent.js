const Event = require('../models/event');

exports.createEvent = async (message) => {
  const event = new Event({
    title: message,
    date: new Date()
  });

  await event.save();

  return "📅 Event scheduled by Calendar Agent";
};
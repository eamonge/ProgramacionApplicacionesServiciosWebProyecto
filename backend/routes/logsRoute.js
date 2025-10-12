const Logs = require("../Models/Logs");

//Log Action
const logAction = async (action, description, userId) => {
  try {
    const logEntry = new Logs({
      action,
      description,
      userId,
    });
    await logEntry.save();
    return { ok: true, logEntry };
  } catch (error) {
    return { error: error.message, ok: false };
  }
};

module.exports = { logAction };

const getPriorityNumber = (priority) => {
  switch (priority) {
    case "high":
      return 1;
    case "mid":
      return 2;
    case "low":
      return 3;
    default:
      throw new Error(
        `Invalid priority value: ${priority}. Expected 'high', 'mid', or 'low'.`
      );
  }
};

module.exports = { getPriorityNumber };

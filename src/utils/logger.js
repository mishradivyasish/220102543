// In-app logger (client side)

const logs = [];

function log(level, message, data = null) {
  logs.push({
    level,
    message,
    data,
    time: new Date().toISOString()
  });
}

const logger = {
  info: (msg, data) => log("INFO", msg, data),
  error: (msg, err) => log("ERROR", msg, err),
  getLogs: () => logs
};

export default logger;

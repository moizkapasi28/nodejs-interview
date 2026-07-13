import pino from "pino";
import pretty from "pino-pretty";

const consoleStream = pretty({ colorize: true });

const logFilePath = "./logs/app.log";
const fileStream = pino.destination(logFilePath);

const logger = pino(
  {
    level: "info",
  },
  pino.multistream([{ stream: consoleStream }, { stream: fileStream }]),
);

export default logger;

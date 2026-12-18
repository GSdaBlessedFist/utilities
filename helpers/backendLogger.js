// 2026-12-17 23:16
import chalk from "chalk";
import { inspect } from "node:util";
import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LOGGER_FILE = fileURLToPath(import.meta.url);

function getCallerLocation() {
    const originalFormatter = Error.prepareStackTrace;

    try {
        Error.prepareStackTrace = (_, stack) => stack;

        const error = {};
        Error.captureStackTrace(error, getCallerLocation);

        const caller = error.stack.find(
            frame => frame.getFileName() !== LOGGER_FILE
        );

        return caller
        ? `${path.basename(caller.getFileName())}:${caller.getLineNumber()}`
        : "unknown";
    } finally {
        Error.prepareStackTrace = originalFormatter;
    }
}

function hslToHex([h, s = 100, l = 50]) {
    s /= 100;
    l /= 100;

    const a = s * Math.min(l, 1 - l);
    const k = n => (n + h / 30) % 12;
    const f = n =>
    l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));

    return "#" + [f(0), f(8), f(4)]
    .map(value =>
    Math.round(value * 255).toString(16).padStart(2, "0")
    )
    .join("");
}

function log(level, sourceName, data, variableName = "", hue = [25, 50]) {
    // Preserve the original "off" convention.
    if (sourceName.toLowerCase().includes("off")) return;

    const timestamp = new Date().toISOString();
    const location = getCallerLocation();
    const sourceColor = chalk.hex(hslToHex(hue));

    const label = `${timestamp} ${level} ${sourceName} [${location}]`;
    const variable = variableName ? `${variableName}:` : "";

    const output = [
        chalk.gray(timestamp),
        chalk.bold(level),
        sourceColor.bold(sourceName),
        chalk.dim(`[${location}]`),
        variable ? chalk.white(variable) : ""
    ].filter(Boolean).join(" ");

    if (Array.isArray(data)) {
        console.log(output);
        console.table(data);
    } else if (typeof data === "object" && data !== null) {
        console.log(output, data);
    } else {
        console.log(output, data ?? "");
    }

    // Optional file logging — disabled by default.
    if (p.fileLogging.enabled) {
        const logPath = path.resolve(p.fileLogging.path);

        mkdirSync(path.dirname(logPath), { recursive: true });

        appendFileSync(
            logPath,
            `${label} ${variableName} ${inspect(data)}\n`,
                       "utf8"
        );
    }
}

/**
 * General-purpose backend logger.
 *
 * @param {string} sourceName - Name of the calling module or source.
 * @param {*} data - Value, object, or array to log.
 * @param {string} [variableName=""] - Optional variable label.
 * @param {number[]} [hue=[25,50]] - HSL color values for the source label.
 */
function p(sourceName, data, variableName = "", hue = [25, 50]) {
    log("INFO", sourceName, data, variableName, hue);
}

p.debug = (source, data, variable = "", hue) =>
log("DEBUG", source, data, variable, hue);

p.info = (source, data, variable = "", hue) =>
log("INFO", source, data, variable, hue);

p.warn = (source, data, variable = "", hue) =>
log("WARN", source, data, variable, hue);

p.error = (source, data, variable = "", hue) =>
log("ERROR", source, data, variable, hue);

// File logging configuration.
p.fileLogging = {
    enabled: true,
    path: "./logs/application.log"
};

export default p;


/*
 STARTERS:

 const sourceName = ""
 const srcColor = [,]
 p(sourceName, data, variableName = "", hue = [25, 50])
 */

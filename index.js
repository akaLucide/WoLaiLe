import settings from "./config";
import { setRegisters } from "./utils/functions.js";
import "./features/autofish.js";
import "./features/autoconfirm.js";

// Command to open the settings GUI
register("command", (...args) => {
    settings.openGUI();
}).setName(`wolaile`).setAliases(["luc"]);

// Register to re-evaluate which triggers should be active when the settings GUI is closed
register("guiClosed", (event) => {
    if (!event.toString().includes("vigilance")) return;
    settings.save();
    setRegisters();
});

// Set registers on startup with a delay to ensure everything is loaded
setTimeout(() => {
    setRegisters();
}, 1000);

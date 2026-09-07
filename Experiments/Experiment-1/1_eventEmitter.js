const EventEmitter = require("events");

const myEmitter = new EventEmitter();

// Listener for greet event
myEmitter.on("greet", () => {
    console.log("Hello!");
});

myEmitter.on("exit", () => {
    console.log("Exit event triggered.");
});

myEmitter.emit("greet");
myEmitter.emit("exit");
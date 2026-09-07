console.log("Start");

setTimeout(() => {
    console.log("setTimeout");
}, 0);

setImmediate(() => {
    console.log("setImmediate");
});

console.log("middle");

process.nextTick(() => {
    console.log("process.nextTick");
});

console.log("End");

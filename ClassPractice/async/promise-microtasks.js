console.log('synchronous: start');

Promise.resolve().then(() => {
    console.log('promise callback');
});

queueMicrotask(() => {
    console.log('queued microtask');
});

console.log('synchronous: end');

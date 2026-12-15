const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('response', (name, id) => {
	console.log(`Name: ${name}, ID: ${id}`);
});

emitter.on('response', (name, id) => {
	console.log(`Response received for ${name} with ID ${id}`);
});

emitter.emit('response', 'Avira', 101);

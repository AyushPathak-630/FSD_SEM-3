const { EventEmitter } = require('events');

const jobs = new EventEmitter();

jobs.once('job:complete', (job) => {
    console.log(`Completed: ${job.name}`);
});

jobs.emit('job:complete', { name: 'compile' });
jobs.emit('job:complete', { name: 'test' });

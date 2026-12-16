const methodNotes = {
    GET: 'Retrieve a representation without changing the resource.',
    POST: 'Submit data, often to create or process a resource.',
    PUT: 'Replace a resource representation.',
    DELETE: 'Request removal of a resource.'
};

function describeMethod(method) {
    const note = methodNotes[method.toUpperCase()];

    if (!note) {
        return 'Method is not covered in this practice guide.';
    }

    return note;
}

console.log('GET:', describeMethod('GET'));
console.log('PATCH:', describeMethod('PATCH'));

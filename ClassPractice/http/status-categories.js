function getStatusCategory(statusCode) {
    if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 599) {
        throw new RangeError('Status code must be an integer from 100 to 599');
    }

    return `${Math.floor(statusCode / 100)}xx`;
}

for (const statusCode of [200, 302, 404, 503]) {
    console.log(`${statusCode} belongs to ${getStatusCategory(statusCode)}`);
}

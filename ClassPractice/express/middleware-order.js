const middleware = [
    (request) => ({ ...request, receivedAt: new Date().toISOString() }),
    (request) => ({ ...request, normalizedPath: request.path.toLowerCase() }),
    (request) => ({ ...request, isApiRequest: request.path.startsWith('/api/') })
];

const request = middleware.reduce(
    (currentRequest, applyMiddleware) => applyMiddleware(currentRequest),
    { path: '/API/COURSES' }
);

console.log(request);

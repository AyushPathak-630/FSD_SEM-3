const typeDefs = `
    type Course {
        id: ID!
        title: String!
    }

    type Query {
        course: Course!
    }
`;

const resolvers = {
    Query: {
        course: () => ({
            id: 'node-basics',
            title: 'Node.js Fundamentals'
        })
    }
};

console.log(typeDefs);
console.log('Example query result:', resolvers.Query.course());

const express = require("express");

const { graphHTTP } = require("express-graphql");

const {buildSchema} = require("graphql");

const app = express();

const PORT = 4000;

let students = [
    {
        id: "1",
        name: "Ayush",
        age: 20,
        department: "CSE"
    },
     {
        id: "2",
        name: "Rahul",
        age: 21,
        department: "IT"
    },
    {
        id: "3",
        name: "Aman",
        age: 20,
        department: "CSE"
    }
];
const schema = buildSchema(`
    type Student {
    id: ID!
    name: String!
    age: Int!
    department: String!
}
    type Query {
    getStudents: [Student]
    getStudent(id: ID!): Student
    }

    type Mutationn {
    addStudent(
    name: String!
    age: Int!
    department: String!
    ): Student
    
    updateStudent(
    id: ID!
    name: String!
    ): Student
    deleteStudent(id: ID!): Student
    }
    `);

    const root = {

    // Get all students
    getStudents: () => {
        return students;
    },

    // Get student by ID
    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    },

    // Add a new student
    addStudent: ({ name, age, department }) => {

        const newStudent = {
            id: String(Date.now()),
            name,
            age,
            department
        };

        students.push(newStudent);

        return newStudent;
    },

    // Update student name
    updateStudent: ({ id, name }) => {

        const student = students.find(student => student.id === id);

        if (!student) {
            throw new Error("Student not found");
        }

        student.name = name;

        return student;
    },

    // Delete student
    deleteStudent: ({ id }) => {

        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            throw new Error("Student not found");
        }

        const deletedStudent = students[index];

        students.splice(index, 1);

        return deletedStudent;
    }
};

// Step 4: Connect GraphQL with Express
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// Step 5: Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});
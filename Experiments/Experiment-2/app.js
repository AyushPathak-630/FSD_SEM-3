const fs = require("fs");

// fs.writeFile("student.txt", "Hello, I am exploring Node.js", (err) => {
//     if(err){
//         console.log("Error:", err);
//         return;
//     }

//     console.log("File created successfully!");
// });

fs.readFile("student.txt", "utf8",(err, data) => {
    if(err){
        console.log("Error:", err);
        return;
    }
    console.log("File content:");
    console.log(data);
});

fs.appendFile("student.txt", "\nI am currently studying in 3rd semester.", 
    (err) => {
        if(err){
            console.log("Error:", err);
            return;
        }
        console.log("File updated successfully!");
    }
);

// fs.unlink("student.txt", (err) => {
//     if(err) {
//         console.log("Error:", err);
//         return;
//     }
//     console.log("File deleted successfully");
// });
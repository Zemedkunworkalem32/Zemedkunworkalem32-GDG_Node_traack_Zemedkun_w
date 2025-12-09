const e = require('express');
const app = e();
const port = 4000;

app.use(e.json()); // parse json request body

// in-memory array for students
const students = [];
let idCounter = 1; // give unique ids

// get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// post request to add a new student
app.post('/students', (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }
    const newStudent = { id: idCounter++, name };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

// put request to update a student by id
app.put('/students/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const student = students.find(s => s.id === parseInt(id));
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    student.name = name || student.name;
    res.json(student);
});

// delete request to remove a student by id
app.delete('/students/:id', (req, res) => {
    const { id } = req.params;
    const index = students.findIndex(s => s.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ error: 'Student not found' });
    }
    students.splice(index, 1);
    res.json({ message: 'Student deleted successfully' });
});

// start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

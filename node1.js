const r =require('express');
const app = r();
const port = 3000;

app.use(r.json());

//get request to home page
app.get('/', (req, res) => {
  res.send('Welcome to the home page!');
});
//get/info request to about page
app.get('/info', (req, res) => {
  res.send('This is the information page.');
});
//post/form request to submit data
app.post('/submit', (req, res) => {
  const data = req.body;
  res.json(req.body);
});

//start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
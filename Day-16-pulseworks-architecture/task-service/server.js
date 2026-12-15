import express from 'express';

const app = express();

app.get('/tasks', (req, res) => {
  res.send('Task Service is running');
});

app.listen(5002, () => { 
    console.log('Task Service is listening on port 5002');
});   

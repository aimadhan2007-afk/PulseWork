import express from 'express';

const app = express();

app.get('/users', (req, res) => {
  res.send('User Service is running');
});

app.listen(5001, () => { 
    console.log('User Service is listening on port 5000');
});   

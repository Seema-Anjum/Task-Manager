const express = require('express');
const cors = require('cors');
const dbPromise = require('./src/db/connection');
const tasksRouter = require('./src/routes/tasks.router');
const insightsRouter = require('./src/services/insights');

const app = express();

// middleware configuration
app.use(express.json());
app.use(cors());
app.use('/tasks', tasksRouter);
app.use('/insights', insightsRouter);

// Test DB connection
dbPromise.then(() => {
    console.log('Connected to the database successfully');
    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000');
    });    
});


app.get('/', (req, res) => {
  res.send('Task Tracker Backend is running');
});




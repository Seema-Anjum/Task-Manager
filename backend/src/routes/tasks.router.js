const express = require('express');
const router = express.Router();
const {getAllTasks, createNewTask, patchTaskById} = require('../services/task.service');
const { generateInsightString } = require('../services/insight.service');
const dbPromise = require('../db/connection');

// get all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await getAllTasks();
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({error: error.message});
    }
});

// create a new task 
router.post("/", async (req, res) => {
    try{
        const result = await createNewTask(req.body);
        res.status(200).json({ task: result });
    }
    catch(error) {
        res.status(500).json({error: error.message});
    }
})

// patch task by ID
router.patch("/:id", async (req, res) => {
    const {id} = req.params;
    try {
        const result = await patchTaskById(id, req.body);
        res.status(200).json({ task: result });
    }
    catch(error) {
        res.status(500).json({error: error.message});
    }
})

// Insights endpoint
router.get("/", async (req, res) => {
  const db = await dbPromise;

  const totalOpen = (await db.get(`SELECT COUNT(*) AS count FROM tasks WHERE status='Open'`)).count;
  const priorityDistribution = await db.all(`SELECT priority, COUNT(*) AS count FROM tasks GROUP BY priority`);
  const dueSoonCount = (await db.get(`
    SELECT COUNT(*) AS count
    FROM tasks
    WHERE DATE(due_date) <= DATE('now', '+7 day') AND status != 'Done'
  `)).count;

  const insightString = generateInsightString({ totalOpen, priorityDistribution, dueSoonCount });

  res.json({
    metrics: { totalOpen, priorityDistribution, dueSoonCount },
    insight: insightString
  });
});

module.exports = router;
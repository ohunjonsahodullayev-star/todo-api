const express = require('express');
const app = express();

app.use(express.json());

// Ma'lumotlar (hozircha xotirada saqlaymiz)
let todos = [];
let id = 1;

// Barchani olish
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Yangi qo'shish
app.post('/todos', (req, res) => {
  const todo = {
    id: id++,
    title: req.body.title,
    done: false
  };
  todos.push(todo);
  res.json(todo);
});

// Tahrirlash
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: 'Topilmadi' });
  todo.title = req.body.title ?? todo.title;
  todo.done = req.body.done ?? todo.done;
  res.json(todo);
});

// O'chirish
app.delete('/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.json({ message: 'O\'chirildi' });
});

app.listen(3000, () => {
  console.log('Server ishlamoqda: http://localhost:3000');
});
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 7070;

// Middleware
app.use(cors());
app.use(express.json());

// Хранение заметок в памяти (в реальном приложении это была бы БД)
let notes = [
  {
    id: 1,
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 2,
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];

let nextId = 3;

// GET /notes - получить все заметки
app.get('/notes', (req, res) => {
  res.json(notes);
});

// POST /notes - создать новую заметку
app.post('/notes', (req, res) => {
  const { content } = req.body;

  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Content is required' });
  }

  const newNote = {
    id: nextId++,
    content: content.trim(),
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// DELETE /notes/:id - удалить заметку
app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  const index = notes.findIndex((note) => note.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes.splice(index, 1);
  res.status(204).send();
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

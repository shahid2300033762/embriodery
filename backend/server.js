require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send({ ok: true, message: 'Elegant Embroidery backend running' }));

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/elegant_embroidery';
console.log('Connecting to MongoDB:', MONGO);
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err.message));

const ExampleSchema = new mongoose.Schema({
  name: String,
  createdAt: { type: Date, default: Date.now }
});
const Example = mongoose.model('Example', ExampleSchema);

app.get('/api/examples', async (req, res) => {
  const items = await Example.find().sort({ createdAt: -1 }).limit(20);
  res.json(items);
});

app.post('/api/examples', async (req, res) => {
  const { name } = req.body;
  const item = new Example({ name });
  await item.save();
  res.status(201).json(item);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

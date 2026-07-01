const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

const brandInfo = {
  name: 'Luna Threads',
  tagline: 'Elevated everyday style',
  mission: 'We create timeless essentials designed to feel luxurious, relaxed, and effortless.'
};

const products = [
  {
    id: 1,
    name: 'Moonrise Knit',
    category: 'Knitwear',
    price: 98,
    description: 'A soft oversized knit with a refined finish for layered everyday looks.'
  },
  {
    id: 2,
    name: 'Solar Utility Jacket',
    category: 'Outerwear',
    price: 148,
    description: 'Lightweight jacket with functional details and polished utility styling.'
  },
  {
    id: 3,
    name: 'Aurora Tee',
    category: 'Basics',
    price: 42,
    description: 'Organic cotton tee with a premium fit and subtle design details.'
  }
];

app.get('/api/brand', (req, res) => {
  res.json(brandInfo);
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(port, () => {
  console.log(`Backend API running on port ${port}`);
});

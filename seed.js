const mongoose = require('mongoose');
const MenuItem = require('./server/models/MenuItem');

mongoose.connect('mongodb://localhost:27017/queueless_canteen');

const seedData = [
  { name: 'Idli', price: 30, category: 'breakfast', image: 'https://via.placeholder.com/300x200?text=Idli', available: true },
  { name: 'Dosa', price: 50, category: 'breakfast', available: true },
  { name: 'Vada', price: 25, category: 'breakfast', available: true },
  { name: 'Pongal', price: 45, category: 'breakfast', available: false },
  { name: 'Rice Meal', price: 80, category: 'lunch', available: true },
  { name: 'Chapati', price: 60, category: 'lunch', available: true },
  { name: 'Parotta', price: 70, category: 'dinner', available: true },
  { name: 'Samosa', price: 20, category: 'snacks', available: true },
  { name: 'Sandwich', price: 40, category: 'snacks', available: true },
  { name: 'Tea', price: 10, category: 'snacks', available: true }
];

async function seed() {
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(seedData);
  console.log('Menu seeded!');
  mongoose.connection.close();
}

seed();

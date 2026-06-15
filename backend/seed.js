const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/product');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cara').then(async () => {
  await Product.deleteMany({});
  await Product.insertMany([
    { name: 'Floral Hawaiian Shirt', brand: 'Adidas', description: 'Colorful summer shirt', price: 78, category: 'men', images: ['images/products/f1.jpg'], sizes: ['S','M','L','XL'], stock: 50, rating: 5, featured: true },
    { name: 'Garden Floral Shirt', brand: 'Adidas', description: 'Fresh floral design', price: 90, category: 'men', images: ['images/products/f2.jpg'], sizes: ['S','M','L','XL'], stock: 40, rating: 5, featured: true },
    { name: 'Vintage Rose Shirt', brand: 'Adidas', description: 'Vintage style shirt', price: 113, category: 'men', images: ['images/products/f3.jpg'], sizes: ['S','M','L','XL'], stock: 35, rating: 5, featured: true },
    { name: 'Cherry Blossom Shirt', brand: 'Adidas', description: 'Cherry blossom print', price: 145, category: 'men', images: ['images/products/f4.jpg'], sizes: ['S','M','L','XL'], stock: 30, rating: 5, featured: true },
    { name: 'Navy Floral Shirt', brand: 'Adidas', description: 'Navy blue floral', price: 178, category: 'men', images: ['images/products/f5.jpg'], sizes: ['S','M','L','XL'], stock: 25, rating: 5, featured: true },
    { name: 'Corduroy Shirt', brand: 'Adidas', description: 'Two tone corduroy', price: 85, category: 'men', images: ['images/products/f6.jpg'], sizes: ['S','M','L','XL'], stock: 20, rating: 5, featured: true },
    { name: 'Floral Pants', brand: 'Adidas', description: 'Casual floral pants', price: 97, category: 'women', images: ['images/products/f7.jpg'], sizes: ['S','M','L','XL'], stock: 15, rating: 5, featured: true },
    { name: 'Cat Print Top', brand: 'Adidas', description: 'Fun cat print', price: 116, category: 'women', images: ['images/products/f8.jpg'], sizes: ['S','M','L','XL'], stock: 10, rating: 5, featured: true },
    { name: 'Blue Oxford Shirt', brand: 'Adidas', description: 'Classic blue oxford', price: 78, category: 'men', images: ['images/products/n1.jpg'], sizes: ['S','M','L','XL'], stock: 50, rating: 5, newArrival: true },
    { name: 'Checked Shirt', brand: 'Adidas', description: 'Classic check pattern', price: 78, category: 'men', images: ['images/products/n2.jpg'], sizes: ['S','M','L','XL'], stock: 45, rating: 5, newArrival: true },
    { name: 'White Linen Shirt', brand: 'Adidas', description: 'Clean white linen', price: 78, category: 'men', images: ['images/products/n3.jpg'], sizes: ['S','M','L','XL'], stock: 40, rating: 5, newArrival: true },
    { name: 'Camo Print Shirt', brand: 'Adidas', description: 'Urban camo style', price: 78, category: 'men', images: ['images/products/n4.jpg'], sizes: ['S','M','L','XL'], stock: 35, rating: 5, newArrival: true },
    { name: 'Denim Shirt', brand: 'Adidas', description: 'Classic denim shirt', price: 78, category: 'men', images: ['images/products/n5.jpg'], sizes: ['S','M','L','XL'], stock: 30, rating: 5, newArrival: true },
    { name: 'Striped Shorts', brand: 'Adidas', description: 'Summer striped shorts', price: 78, category: 'men', images: ['images/products/n6.jpg'], sizes: ['S','M','L','XL'], stock: 25, rating: 5, newArrival: true },
    { name: 'Camel Shirt', brand: 'Adidas', description: 'Camel utility shirt', price: 78, category: 'men', images: ['images/products/n7.jpg'], sizes: ['S','M','L','XL'], stock: 20, rating: 5, newArrival: true },
    { name: 'Dark Grey Shirt', brand: 'Adidas', description: 'Minimal grey shirt', price: 78, category: 'men', images: ['images/products/n8.jpg'], sizes: ['S','M','L','XL'], stock: 15, rating: 5, newArrival: true }
  ]);
  console.log('✅ Products added!');
  process.exit();
});
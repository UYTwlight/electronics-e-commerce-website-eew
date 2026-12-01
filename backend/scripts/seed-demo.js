import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Category from '../src/models/Category.js';
import Brand from '../src/models/Brand.js';
import Product from '../src/models/Product.js';
import User from '../src/models/User.js';
import Cart from '../src/models/Cart.js';
import Property from '../src/models/ProductProperties.js';
import PropertyValue from '../src/models/ProductPropertyValues.js';
import { pathToFileURL } from 'node:url';

export async function seedDemo(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error('MONGODB_URI is required.');
  // Only explicitly named demo databases may receive the public demo accounts.
  const databaseName = new URL(uri).pathname.slice(1);
  if (databaseName !== 'eew_demo') throw new Error('Demo seed requires a database named eew_demo.');
  await mongoose.connect(uri);
  try {
    const categories = {};
    for (const name of ['Phone', 'Laptop', 'Camera', 'Television', 'Watch']) {
      categories[name] = await Category.findOneAndUpdate({ name }, { $setOnInsert: {
        name, image: `/demo-assets/${name.toLowerCase()}.jpg`, description: `${name} demo collection`
      } }, { upsert: true, new: true });
    }
    const brands = {};
    for (const name of ['Apple', 'Samsung', 'Sony', 'Acer']) {
      brands[name] = await Brand.findOneAndUpdate({ name }, { $setOnInsert: {
        name, image: '/demo-assets/laptop.jpg', description: `${name} sample catalog`
      } }, { upsert: true, new: true });
    }
    const samples = [
      ['EEW Phone Pro', 'Phone', 'Apple', 799, 699],
      ['EEW Galaxy Phone', 'Phone', 'Samsung', 649, 599],
      ['EEW Ultrabook 14', 'Laptop', 'Acer', 999, 899],
      ['EEW Notebook Air', 'Laptop', 'Apple', 1199, 1099],
      ['EEW Mirrorless Camera', 'Camera', 'Sony', 899, 799],
      ['EEW Travel Camera', 'Camera', 'Sony', 549, 499],
      ['EEW Smart TV 55', 'Television', 'Samsung', 799, 749],
      ['EEW Cinema TV 65', 'Television', 'Sony', 1299, 1199],
      ['EEW Smart Watch', 'Watch', 'Apple', 299, 249],
      ['EEW Active Watch', 'Watch', 'Samsung', 229, 199],
    ];
    for (const [i, [name, category, brand, price, salePrice]] of samples.entries()) {
      const product = await Product.findOneAndUpdate({ name }, { $setOnInsert: {
        name, category_id: categories[category]._id, brand_id: brands[brand]._id,
        price, salePrice, cost: Math.round(salePrice * 0.7), totalStock: 25 + i,
        image: `/demo-assets/${category.toLowerCase()}.jpg`, rating: 0,
        totalSales: 100 - i * 5,
        description: `Sample ${category.toLowerCase()} for the EEW local demo. Illustrative category image; specifications and prices are fictional.`,
      } }, { upsert: true, new: true });
      const property = await Property.findOneAndUpdate({ category_id: categories[category]._id, name: 'Warranty' },
        { $setOnInsert: { description: 'Demo warranty' } }, { upsert: true, new: true });
      await PropertyValue.updateOne({ product_id: product._id, property_id: property._id },
        { $setOnInsert: { value: '12 months (demo)' } }, { upsert: true });
    }
    for (const [userName, role] of [['demo', 'user'], ['admin', 'admin']]) {
      const user = await User.findOneAndUpdate({ userName }, { $setOnInsert: {
        fullName: role === 'admin' ? 'EEW Demo Admin' : 'EEW Demo Customer', userName,
        email: `${userName}@eew.example`, password: await bcrypt.hash('EewDemo123!', 10), role,
      } }, { upsert: true, new: true });
      await Cart.updateOne({ userId: user._id }, { $setOnInsert: { items: [] } }, { upsert: true });
    }
    console.log('Demo seeded: 10 products, 5 categories, 4 brands. Users: demo / admin; password: EewDemo123!');
  } finally {
    await mongoose.disconnect();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  seedDemo().catch(error => { console.error(error.message); process.exitCode = 1; });
}

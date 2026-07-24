// CLI: npm install mongoose --save
const mongoose = require('mongoose');

// ==========================================
// 1. SCHEMAS DEFINITION
// ==========================================

const AdminSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  username: String,
  password: String
}, { versionKey: false });

const CategorySchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  name: String
}, { versionKey: false });

const CustomerSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  username: String,
  password: String,
  name: String,
  phone: String,
  email: String,
  active: Number,
  token: String,
}, { versionKey: false });

const ProductSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  name: String,
  price: Number,
  image: String,
  cdate: Number,
  category: CategorySchema // Nhúng trực tiếp CategorySchema vào Product
}, { versionKey: false });

const ItemSchema = mongoose.Schema({
  product: ProductSchema, // Nhúng trực tiếp ProductSchema vào Item
  quantity: Number
}, { versionKey: false, _id: false }); // Không tạo _id tự động cho sub-document này

const OrderSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  cdate: Number,
  total: Number,
  status: String,
  customer: CustomerSchema, // Nhúng thông tin khách hàng lúc đặt hàng
  items: [ItemSchema]       // Mảng chứa các sản phẩm được mua
}, { versionKey: false });

// ==========================================
// 2. MODELS INITIALIZATION
// ==========================================

const Admin = mongoose.model('Admin', AdminSchema);
const Category = mongoose.model('Category', CategorySchema);
const Customer = mongoose.model('Customer', CustomerSchema);
const Product = mongoose.model('Product', ProductSchema);
const Order = mongoose.model('Order', OrderSchema);

// ==========================================
// 3. EXPORTS
// ==========================================

module.exports = { 
  Admin, 
  Category, 
  Customer, 
  Product, 
  Order 
};
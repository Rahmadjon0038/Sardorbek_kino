🛒 Products API
📌 API Methodlari
➕ Yangi maxsulot qo‘shish

POST http://localhost:5000/api/products

{
  "name": "Nike Air Max",
  "price": 150,
  "quantity": 10,
  "size": "42"
}

❌ Maxsulotni o‘chirish

DELETE http://localhost:5000/api/products/:id
(id URL orqali yuboriladi)

✅ Sotildi deb belgilash

PUT http://localhost:5000/api/products/:id/sell
(id URL orqali yuboriladi)

🔄 Qaytarildi deb belgilash

PUT http://localhost:5000/api/products/:id/return
(id URL orqali yuboriladi)

📋 Hamma maxsulotlarni olish

GET http://localhost:5000/api/products

🛍️ Sotilgan maxsulotlarni olish

GET http://localhost:5000/api/products/sold

📦 Qaytarilgan maxsulotlarni olish

GET http://localhost:5000/api/products/returned
# Sardorbek_kino

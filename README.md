# ShopZone – Full Stack E-commerce Website

Features:
- Product listing, search and category filter
- Product details
- Cart with quantity controls and localStorage
- Register / login / logout with JWT
- Checkout and order placement
- My Orders with cancel-order support
- MongoDB + Mongoose backend
- Responsive modern UI
- Demo seed products

## Run
1. Install Node.js (18+ recommended).
2. Create a MongoDB database (local MongoDB or MongoDB Atlas).
3. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
4. Open a terminal in this folder and run:
   `npm install`
5. Seed demo products:
   `node backend/seed.js`
6. Start:
   `npm start`
7. Open http://localhost:5000

Demo account after seeding:
Email: demo@shopzone.com
Password: demo123

Admin note: the seed file creates products only. User registration creates normal users.

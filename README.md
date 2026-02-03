Mini Sociomile – Ticketing System

📌 Deskripsi

Mini Sociomile adalah aplikasi ticketing sederhana berbasis web yang terdiri dari:

Backend API menggunakan Go (Gin)

Frontend menggunakan React

Authentication menggunakan JWT

Database MySQL

Aplikasi ini memungkinkan user untuk login, membuat ticket, dan melihat daftar ticket miliknya.

🚀 Cara Menjalankan Aplikasi
1️⃣ Persiapan

Pastikan sudah terinstall:

Go ≥ 1.20

Node.js ≥ 18

MySQL ≥ 8

Git

2️⃣ Setup Database

Buat database:

CREATE DATABASE sociomile;


Tabel utama:

CREATE TABLE tickets (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  tenant_id BIGINT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'open',
  priority VARCHAR(50) DEFAULT 'medium',
  assigned_agent_id BIGINT NULL,
  customer_id BIGINT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

3️⃣ Menjalankan Backend

Masuk ke folder backend:

cd backend
go mod tidy
go run cmd/server/main.go


Backend berjalan di:

http://localhost:8080

4️⃣ Menjalankan Frontend

Masuk ke folder frontend:

cd frontend
npm install
npm start


Frontend berjalan di:

http://localhost:3000

🔐 Environment Variables
Backend (config/config.go)
DBUser = "root"
DBPass = ""
DBHost = "127.0.0.1"
DBPort = "3306"
DBName = "sociomile"
JWT_SECRET = "secret-key"


⚠️ Untuk production, WAJIB menggunakan .env dan tidak hardcode.

Frontend
REACT_APP_API_URL=http://localhost:8080


Digunakan di:

baseURL: process.env.REACT_APP_API_URL

📡 Daftar Endpoint API
🔑 Authentication
Method	Endpoint	Description
POST	/auth/login	Login user

Request

{
  "email": "agent@sociomile.test",
  "password": "123456"
}

🎫 Tickets (Protected – JWT Required)
Method	Endpoint	Description
GET	/tickets	List ticket user
POST	/tickets	Create ticket
PUT	/tickets/:id/status	Update status ticket

Header

Authorization: Bearer <token>


Create Ticket Request

{
  "title": "Error login",
  "description": "Tidak bisa login di aplikasi",
  "priority": "high"
}"# Mini-Sociomile-frontend" 

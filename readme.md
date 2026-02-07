# 🔗 URL Shortener Backend

A simple and scalable backend service to shorten long URLs, redirect users to the original URL, and track analytics such as visit count and timestamps.

---

## 🚀 Features

- ✅ Shorten any valid URL  
- 🔁 Redirect short URL to original URL  
- 📊 Analytics tracking  
  - Total clicks  
  - Visit timestamps  
  - User agent / IP (optional)  
- 🛠 RESTful API design  
- ⚡ Fast and lightweight  
- 🗄 Database persistence

---

## 🧱 Tech Stack

- **Runtime:** Node.js  
- **Framework:** Express.js  
- **Database:** MongoDB  
- **ORM:** Mongoose  
- **ID Generation:** NanoID / custom short ID  
- **Tools:** Postman, Nodemon

---

## 📁 Project Structure
url-shortener-backend/
│
├── src/
│   ├── db/
│   │   └── index.js
│   │
│   ├── controllers/
│   │   └── url.controller.js
│   │
│   ├── models/
│   │   └── url.model.js
│   │
│   ├── routes/
│   │   └── url.routes.js
│   │
│   ├── services/
│   │   └── url.service.js
│   │
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   ├── validate.middleware.js
│   │   └── rateLimit.middleware.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   └── ApiResponse.js
│   │   └── asyncHandler.js
│   │
│   ├── app.js
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
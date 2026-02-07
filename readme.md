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

## Postman API Collection
- "https://rounakmitra9-1488925.postman.co/workspace/Rounak-Mitra's-Workspace~84e09429-7bc0-4853-8704-c89e289073f7/collection/47414465-c84defb2-a4af-49a7-b4c9-8cc3093712a0?action=share&source=copy-link&creator=47414465"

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
# Narodiya Backend

Folder structure (do not flatten this when uploading to GitHub):

narodiya-backend/
├── config/
│   └── db.js
├── models/
│   ├── Admin.js
│   ├── Equipment.js
│   └── Quote.js
├── middleware/
│   └── auth.js
├── routes/
│   ├── admin.js
│   ├── equipment.js
│   └── quotes.js
├── .env.example   (copy to .env locally, fill in real values, NEVER commit .env)
├── .gitignore
├── package.json
├── seed.js
└── server.js

Setup:
1. npm install
2. cp .env.example .env   (then fill in real values)
3. npm run seed
4. npm run dev

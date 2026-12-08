# FASHION: Two-Way Fashion Designer and Tailoring Marketplace (MERN)

**Status: Stage 1 of 6 (backend foundation).** Included: project structure, all 12 Mongoose models, JWT authentication
with roles, error handling, and a seed script that fills MongoDB with demo data.
Coming next: core APIs, requests/bookings/orders, chat and admin, React frontend.

## 1. Install the tools (once, on Windows)
1. Node.js LTS: https://nodejs.org
2. MongoDB Community Server and MongoDB Compass: https://www.mongodb.com/try/download/community
   (tick "Install MongoDB as a Service" so it starts automatically)
3. VS Code: https://code.visualstudio.com

## 2. Run the backend (VS Code terminal, PowerShell)
```powershell
cd FASHION-MERN-Capstone\server
copy .env.example .env
npm install
npm run seed
npm run dev
```
Open http://localhost:5000/api/health. It should show `{"status":"ok"...}`.
In MongoDB Compass, connect to `mongodb://127.0.0.1:27017` and open the `fashion` database to see the seeded data.

Edit `server\.env` and replace `JWT_SECRET` with a long random string before sharing the project.

## 3. Test login (new PowerShell window)
```powershell
$body = @{ email = "customer01@fashion.test"; password = "Customer@123" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/login -ContentType "application/json" -Body $body
```
Demo logins: see `Documentation\DEMO_CREDENTIALS.md`. API list: `Documentation\API.md`.

## 4. Portraits
The seed script creates illustrated placeholder avatars in `client\public\images\designers\`.
To use real AI-generated portraits, save them as `designer-01.jpg` ... `designer-30.jpg` (and `customer-01.jpg` ... `customer-20.jpg`)
in the same folders, then run `npm run seed` again. Real photos are picked up automatically.

## 5. Check the seed data without a database
`npm run seed:dry` validates all demo documents against the models.

## Notes
- Passwords are hashed with `bcryptjs` (a pure JavaScript bcrypt, so it installs on Windows without build tools).
- Two designer accounts (designer29 and designer30) are "pending" so the admin approval flow can be demonstrated.

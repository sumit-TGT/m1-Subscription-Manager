# 🚀 Subscription Manager Microservice

This microservice manages subscriptions (activate, deactivate, fetch by ID) using **Node.js**, **Express**, and **Azure Cosmos DB**.

---

🛠️ Tech Stack

Node.js + Express – Backend Framework
Azure Cosmos DB – Database
Postman – API Testing


## 📂 Project Structure
├── config/
│ └── db.js # Cosmos DB connection
├── controllers/
│ └── subscriptionController.js
├── middleware/
│ └── errorHandler.js
├── models/
│ └── subscriptionModel.js
├── routes/
│ └── subscriptionRoutes.js
├── app.js # Main entry point
├── .env # Environment variables
└── package.json
|__README.md


---

## ⚙️ Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/subscription-manager.git
cd subscription-manager

2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables

Create a .env file in the root:
PORT=3000
COSMOS_URI=your-cosmosdb-connection-uri
COSMOS_DB_NAME=SubscriptionDB
COSMOS_CONTAINER=Subscriptions

4️⃣ Run the service
npm start

Server will start at:
👉 http://localhost:3000

📡 API Endpoints
✅ Activate Subscription
POST /api/subscription/activate

Request Body
{
  "subscriptionId": "sub123",
  "startDate": "2025-08-20",
  "maxScans": 100
}

Response
{
  "success": true,
  "message": "Subscription activated",
  "data": {
    "id": "sub123",
    "startDate": "2025-08-20",
    "maxScans": 100,
    "scansUsed": 0,
    "status": "active"
  }

❌ Deactivate Subscription
POST /api/subscription/deactivate

Request Body
{
  "subscriptionId": "sub123"
}

Response
{
  "success": true,
  "message": "Subscription deactivated",
  "data": { "subscriptionId": "sub123" }
}

🔍 Get Subscription By ID
GET /api/subscription/:id

Example
GET /api/subscription/sub123

Response
{
  "success": true,
  "data": {
    "id": "sub123",
    "startDate": "2025-08-20",
    "maxScans": 100,
    "scansUsed": 0,
    "status": "active"
  }

🧪 Testing with Postman

A Postman collection is included:
📁 subscription_manager_postman_collection.json

To use:

Open Postman → Import.

Select the file.

Test the API endpoints.

👨‍💻 Author

 Sumit Kumar
 @Intern [TGT] 



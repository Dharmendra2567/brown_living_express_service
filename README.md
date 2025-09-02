# Brown Living Express Service

A simple Node.js/Express backend with two APIs:
- **GET /products** → returns a list of hardcoded products
- **POST /cart** → accepts productId and quantity, returns total price

---

## 🚀 Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/Dharmendra2567/brown_living_express_service.git
   cd brown_living_express_service
Install dependencies:

```
npm install
Start server:
```
```
npm start
API will run at:
http://localhost:5000
```

📌 API Endpoints
1. GET /products
URL: http://localhost:5000/products

Response:

```
[
  { "id": 1, "name": "Laptop", "price": 60000 },
  { "id": 2, "name": "Smartphone", "price": 25000 },
  { "id": 3, "name": "Headphones", "price": 3000 },
  { "id": 4, "name": "Keyboard", "price": 1500 }
]
```
2. POST /cart
URL: http://localhost:5000/cart

Body (JSON):

```
{
  "productId": 1,
  "quantity": 2
}
```
Response:

```
{
  "product": "Laptop",
  "quantity": 2,
  "totalPrice": 120000
}
```
🧪 Testing with Postman
Open Postman.

```
For GET:

Method: GET


URL: http://localhost:5000/products
```

Click Send → list of products will appear.

```
For POST:

Method: POST

URL: http://localhost:5000/cart
```

Go to Body → raw → JSON

Add:

```
{
  "productId": 2,
  "quantity": 3
}
```
Click Send → total price will be calculated.


---

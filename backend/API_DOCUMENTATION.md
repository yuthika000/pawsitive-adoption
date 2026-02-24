# Pawsitive Adoption API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format
All responses follow this format:
```json
{
  "success": true|false,
  "data": {}, // or "message": "string"
  "error": "string" // only on error
}
```

---

## Authentication Endpoints

### Register Customer
**POST** `/auth/register`

Register a new customer account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }
}
```

### Login
**POST** `/auth/login`

Login with email and password (works for both admin and customer).

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }
}
```

### Get Current User
**GET** `/auth/me`

Get the currently authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Pet Endpoints

### Get Available Pets
**GET** `/pets`

Get all available pets with optional search and pagination.

**Query Parameters (optional):**
- `animalType` - Filter by animal type (Dog, Cat, Rabbit, Bird, Other)
- `breed` - Filter by breed (case-insensitive search)
- `gender` - Filter by gender (Male, Female)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Example:** `/pets?animalType=Dog&gender=Male&page=1&limit=5`

**Response:**
```json
{
  "success": true,
  "count": 5,
  "total": 25,
  "pagination": {
    "page": 1,
    "limit": 10,
    "pages": 3
  },
  "data": [
    {
      "_id": "pet_id",
      "name": "Buddy",
      "animalType": "Dog",
      "breed": "Golden Retriever",
      "gender": "Male",
      "color": "Golden",
      "age": "2 years",
      "description": "Friendly dog...",
      "image": "default-pet.jpg",
      "status": "Available",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Pet
**GET** `/pets/:id`

Get details of a specific pet.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "pet_id",
    "name": "Buddy",
    "animalType": "Dog",
    "breed": "Golden Retriever",
    "gender": "Male",
    "color": "Golden",
    "age": "2 years",
    "description": "Friendly dog...",
    "image": "default-pet.jpg",
    "status": "Available",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Create Pet (Admin Only)
**POST** `/pets`

Create a new pet listing.

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "Buddy",
  "animalType": "Dog",
  "breed": "Golden Retriever",
  "gender": "Male",
  "color": "Golden",
  "age": "2 years",
  "description": "Friendly and energetic dog looking for a loving home"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "pet_id",
    "name": "Buddy",
    "animalType": "Dog",
    "breed": "Golden Retriever",
    "gender": "Male",
    "color": "Golden",
    "age": "2 years",
    "description": "Friendly and energetic dog looking for a loving home",
    "image": "default-pet.jpg",
    "status": "Available",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update Pet (Admin Only)
**PUT** `/pets/:id`

Update an existing pet's information.

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:** Same as create pet

### Delete Pet (Admin Only)
**DELETE** `/pets/:id`

Delete a pet from the system.

**Headers:** `Authorization: Bearer <admin_token>`

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

### Mark Pet as Adopted (Admin Only)
**PATCH** `/pets/:id/adopt`

Mark a pet as adopted.

**Headers:** `Authorization: Bearer <admin_token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "pet_id",
    "status": "Adopted",
    // ... other pet fields
  }
}
```

### Get All Pets (Admin Only)
**GET** `/pets/admin/all`

Get all pets including adopted ones (admin view).

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:** Same as public pets endpoint

---

## Health Check

### Health Status
**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "success": true,
  "message": "Pawsitive Adoption API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (invalid/missing token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Internal Server Error |

## Error Response Format
```json
{
  "success": false,
  "error": "Error message description"
}
```

## Rate Limiting
- 100 requests per 15 minutes per IP address
- Exceeded limits return HTTP 429

## Security Features
- JWT authentication with 7-day expiration
- Password hashing with bcrypt
- Input validation on all endpoints
- CORS protection
- Security headers via Helmet
- Role-based access control

## Default Admin Account
For testing purposes:
- Email: `admin@pawsitive.com`
- Password: `admin123`
- Role: `ADMIN`

## Testing
Run the test scripts to verify API functionality:
```bash
# Test basic functionality
node test-api.js

# Test admin functionality
node test-admin.js
```

# 🐾 Pet Shop API

A robust, type-safe RESTful API built with **Express.js** and **TypeScript** for managing pet adoption records. This project demonstrates a clean, layered architecture with modular routes, controllers, validation middleware, and a type-safe mock data store.

---

## 🚀 Key Features

- **TypeScript-First**: Full compile-time type safety with native Express types and generic request/response bindings.
- **Layered Architecture**: Clean separation of concerns between Routing, Controllers, Middleware, and Data layers.
- **Advanced Query Filtering**: Dynamic search options for retrieval, including filters for `species`, `adopted` status, and age ranges (`minAge` / `maxAge`).
- **Custom Middleware**:
  - **`validateNumericId`**: Automatically validates that incoming resource IDs are properly formatted integers.
  - **`pleaseAuth`**: Mock query-parameter authentication to mimic route protection.
- **Robust Error Handling**: Standardized JSON responses for 400 Bad Requests, 401 Unauthorized, and 404 Not Found (both resource and route level).
- **CORS Enabled**: Out-of-the-box support for Cross-Origin Resource Sharing.

---

## 📂 Project Architecture

The project is structured according to modular backend design principles:

```text
📦TS
 ┣ 📂dist/                     # Compiled JavaScript files
 ┣ 📂src/                      # Source code
 ┃ ┣ 📜index.ts                # Express application entry point & setup
 ┃ ┣ 📂controllers/            # Business logic and request handlers
 ┃ ┃ ┣ 📜pets.controllers.ts
 ┃ ┣ 📂data/                   # Data layer (in-memory mock store & models)
 ┃ ┃ ┣ 📜pets.ts
 ┃ ┣ 📂middleware/             # Request validation & auth middlewares
 ┃ ┃ ┣ 📜pets.middleware.ts
 ┃ ┣ 📂routes/                 # API route definitions
 ┃ ┃ ┣ 📜pets.routes.ts
 ┣ 📜package.json              # Project dependencies & scripts
 ┣ 📜tsconfig.json             # TypeScript compiler options
 ┣ 📜README.md                 # Project documentation
```

---

## 🛠️ Tech Stack & Dependencies

- **Runtime Environment**: [Node.js](https://nodejs.org/) (v20+ recommended)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (v7.0+)
- **Web Framework**: [Express.js](https://expressjs.com/) (v5.2+)
- **Middlewares**: [CORS](https://github.com/expressjs/cors)
- **Development Tooling**: `@tsconfig/node20`, `@types/express`, `@types/cors`, `nodemon`

---

## 🏁 Getting Started

### Prerequisites

Ensure you have Node.js and npm installed on your machine.
- Node.js: `node -v` (v20.x or above recommended)
- npm: `npm -v`

### Installation

1. Navigate to the project directory:
   ```bash
   cd TS
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

### Running the Application

The project uses a unified start script that compiles the TypeScript files and starts the compiled server:

```bash
npm start
```

*This command runs `npx tsc` followed by `node dist/index.js`.*

Alternatively, to manually compile the TypeScript source files into JavaScript:

```bash
npx tsc
```
The compiled files will be located in the `dist/` directory.

The server will be available on: **`http://localhost:8000`**

---

## 📋 Data Model

The API enforces strict data consistency using the following TypeScript type definition:

```typescript
export type Pet = {
    id: number;
    name: string;
    species: string;
    breed: string;
    adopted: boolean;
    age: number;
    intakeDate: Date;
    adoptionDate?: Date;
    medicalRecord: {
        vaccinations: string[];
        weightKg: number;
        microchip: string | null;
    };
    photo: string;
};
```

---

## 🌐 API Endpoints Reference

### 1. Get All Pets
Retrieves a list of all pets in the store. Supports multiple query filters.

* **URL**: `/pets`
* **Method**: `GET`
* **Query Parameters** (Optional):
  * `species` (string): Filter by animal type (e.g., `dog`, `cat`). Case-insensitive.
  * `adopted` (boolean): Filter by adoption status (`true` or `false`).
  * `minAge` (number): Minimum age of the pet.
  * `maxAge` (number): Maximum age of the pet.

#### Sample Request
```bash
curl "http://localhost:8000/pets?species=dog&adopted=false&minAge=2"
```

#### Sample Response (`200 OK`)
```json
[
  {
    "id": 3,
    "name": "Max",
    "species": "Dog",
    "breed": "German Shepherd",
    "adopted": false,
    "age": 2,
    "intakeDate": "2023-04-10T00:00:00.000Z",
    "medicalRecord": {
      "vaccinations": [
        "Rabies",
        "Bordetella"
      ],
      "weightKg": 34.5,
      "microchip": "985141002341892"
    },
    "photo": "https://example.com/images/max.jpg"
  }
]
```

---

### 2. Get Pet by ID
Retrieves details for a specific pet.

* **URL**: `/pets/:id`
* **Method**: `GET`
* **URL Params**:
  * `id` (Required): The unique numeric ID of the pet.
* **Query Parameters** (Required):
  * `password` (string): Mock authorization key. Must be set to `please`.

#### Sample Request
```bash
curl "http://localhost:8000/pets/3?password=please"
```

#### Sample Response (`200 OK`)
```json
{
  "id": 3,
  "name": "Max",
  "species": "Dog",
  "breed": "German Shepherd",
  "adopted": false,
  "age": 2,
  "intakeDate": "2023-04-10T00:00:00.000Z",
  "medicalRecord": {
    "vaccinations": [
      "Rabies",
      "Bordetella"
    ],
    "weightKg": 34.5,
    "microchip": "985141002341892"
  },
  "photo": "https://example.com/images/max.jpg"
}
```

#### Error Scenarios

* **Invalid ID Format (e.g., non-numeric ID)**: `400 Bad Request`
  ```json
  {
    "message": "Invalid Pet ID format. ID must be a number."
  }
  ```

* **Missing/Incorrect Password query parameter**: `401 Unauthorized`
  ```json
  {
    "message": "Unauthorized. Please provide the correct password."
  }
  ```

* **Pet ID Not Found**: `404 Not Found`
  ```json
  {
    "message": "Pet not found"
  }
  ```

---

### 3. Route Not Found (Fallback)
Any request to an undefined endpoint returns a structured 404 error.

* **URL**: `/*`
* **Sample Response (`404 Not Found`)**:
  ```json
  {
    "message": "Route not found"
  }
  ```

---

## ⚡ Future Enhancements

- **Database Integration**: Migrate the in-memory data store (`src/data/pets.ts`) to a persistent database (e.g., PostgreSQL with Prisma or MongoDB with Mongoose).
- **Secure Authentication**: Replace the query-string mock authentication with standard HTTP headers, JWT tokens, or OAuth2.
- **Input Validation**: Use schemas (such as Zod or Joi) for robust validation of request bodies and query parameters.
- **Unit & Integration Testing**: Set up a testing framework (such as Jest or Vitest) alongside Supertest to verify routes and business logic.
- **Docker Support**: Containerize the application for consistent local development and production deployments.

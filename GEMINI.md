# GEMINI Instructions (`GEMINI.md`)

Welcome to the **Pet Shop API** workspace. This document serves as the primary instructional context, architectural guideline, and development reference for any AI agent or developer working in this repository.

---

## 1. Directory Structure & Architecture

The project follows a clean, layered architectural pattern, separating routing, business logic, request validation, and data.

```text
TS/
├── dist/                          # Compiled JavaScript assets (generated on build)
├── src/                           # TypeScript source directory
│   ├── controllers/               # Business logic & request handlers
│   │   └── pets.controllers.ts    # Handlers for retrieving pets (all/filtered or by ID)
│   ├── data/                      # Data layer (types & mock database)
│   │   └── pets.ts                # Pet type definition and in-memory data array
│   ├── middleware/                # Express Middlewares
│   │   └── pets.middleware.ts     # ID validation and mock query-param auth
│   ├── routes/                    # Route definitions
│   │   └── pets.routes.ts         # Routes mapping for endpoints (e.g., /pets)
│   └── index.ts                   # Application entry point, CORS config, and root listener
├── .gitignore                     # Git ignore rules
├── package.json                   # Node.js dependencies, metadata, and scripts
├── tsconfig.json                  # TypeScript compiler options
└── README.md                      # General user-facing documentation
```

---

## 2. Tech Stack & Configuration

* **Runtime & Package Manager**: Node.js (v20+ recommended), npm.
* **Core Framework**: Express.js (v5.2+) with Cross-Origin Resource Sharing (`cors`) enabled.
* **Language**: TypeScript (v7.0+).
  * Configurations are extended from `@tsconfig/node20/tsconfig.json`.
  * Output directory is configured as `./dist` and root source as `./src`.
* **CommonJS Target**: The project is packaged as CommonJS (`"type": "commonjs"` in `package.json`), but source files are written using ESModule-style import/export syntax, compiled to CommonJS via `tsc`.

---

## 3. Key Workflows & Commands

### Installing Dependencies
```bash
npm install
```

### Building & Running the Application
To compile TypeScript files and run the server (which listens on `http://localhost:8000` by default):
```bash
npm start
```
*Behind the scenes, this executes:*
```bash
npx tsc && node dist/index.js
```

### Manual Compilation
To compile source code into JavaScript without launching the server:
```bash
npx tsc
```

---

## 4. Data Models

The core model is the `Pet` type defined in `src/data/pets.ts`:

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

## 5. Development Conventions & Coding Standards

To maintain consistency and type safety throughout the codebase, strictly adhere to the following rules:

### A. Strict Type Safety & Annotation
* **Express Typing**: Always use explicit types from `express` (e.g., `Request`, `Response`, `NextFunction`, `Router`).
* **Route Param & Query Typing**: Fully type request params, query parameters, and response bodies in controller signatures using Express generics:
  ```typescript
  // Example query parameter interface
  type PetQueryParams = {
      species?: string;
      adopted?: 'true' | 'false';
      minAge?: string;
      maxAge?: string;
  };

  // Controller with generic bindings
  const getPets = (
      req: Request<{}, unknown, {}, PetQueryParams>,
      res: Response<Pet[] | { message: string }>
  ): void => { ... };
  ```
* **No `any` or Casts**: Avoid using `any` or bypassing the compiler with unsafe casts. Write proper type guards, checks, or runtime assertions.

### B. Separation of Concerns (Layered Architecture)
* **Routes File**: Map paths to controllers. Attach validation and authorization middleware here. Do not write business logic or body validation inside routes files.
* **Controllers**: Retrieve parameters/query filters, fetch/manipulate data, and return responses. Do not hardcode validation rules that are reusable.
* **Middleware**: Perform validation checks (e.g., confirming parameter is numeric) and authentication. If criteria are not met, return an early response (e.g., `400` or `401`) and short-circuit the execution. Otherwise, invoke `next()`.

### C. Standard Response Formats
* **Success Format**: Return payload objects or arrays directly with appropriate HTTP status codes (usually `200 OK`).
* **Error Format**: All errors, bad requests, unauthorized attempts, and missing resources must return a JSON body matching the shape:
  ```json
  { "message": "<detailed description of the error>" }
  ```
  * *400 Bad Request*: Used for invalid input formats (e.g., non-numeric IDs).
  * *401 Unauthorized*: Used for failed security credentials / passwords.
  * *404 Not Found*: Used when a resource ID does not match, or for unregistered fallback routes.

### D. Coding & Styling Style
* **Imports**: Always use ESModule import style (e.g., `import express from "express";`). Do not use CommonJS `require()`.
* **Named Exports**: Prefer explicit exports (e.g., `export const ...` or `export { ... }`) for utilities, middlewares, and controllers to keep imports clean and traceable.
* **Formatting**: Maintain consistent double quotes for strings, standard indentation (4 spaces or as specified by workspace files), and explicit semi-colons where applicable.

## 6. General Principles
- **Clean Code & Self-Documentation**: Always write modular, readable code. Include concise inline comments for complex visual logic or API state handling so any developer can read it instantly.
- **Minimal Dependencies**: Use core native features (e.g., standard Fetch API, native hooks) before installing lightweight third-party packages. Avoid installing heavy UI kits unless explicitly requested.

## 7. Execution Protocol
1. **Plan First**: Before writing any code for a feature, read `PLAN.md` in the root.
2. **Keep the Plan Updated**: If starting a new feature or subtask, outline the step-by-step UI architecture inside `PLAN.md` first. Mark tasks as `[ ]` (Pending), `[x]` (Completed), or `[-]` (In Progress).
3. **Source of Truth**: Refer to existing backend code and `PLAN.md` to prevent hallucinations or redundant API endpoints.

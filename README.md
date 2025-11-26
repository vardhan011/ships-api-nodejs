# Ships REST API

## Description
This is a simple RESTful API built with Node.js and Express to manage ships. It supports basic CRUD operations with input validation.

## Tech Stack
- Node.js
- Express.js (web framework)
- Joi (validation library)
- In-memory storage (JavaScript array)

## Setup Instructions

### Prerequisites
- Node.js (LTS version recommended)
- npm (comes bundled with Node.js)

### Installation
1. Clone the repository or download the project folder.
2. Open a terminal in the project directory.
3. Run the following command to install dependencies:

npm install

text

### Running the API
Start the API server by running:

node index.js

text
By default, the server runs on `http://localhost:3000`.

## API Endpoints

- `GET /ships`
  - Fetch a list of all ships.

- `POST /ships`
  - Add a new ship.
  - Expect JSON body:
    ```
    {
      "name": "Ship Name",
      "email": "contact@example.com",
      "dateTime": "2025-11-26T12:00:00Z"  // Optional
    }
    ```

- `GET /ships/:id`
  - Fetch a specific ship by its `id`.

- `PUT /ships/:id`
  - Update an existing ship by `id`.
  - Expect JSON body similar to POST.

- `DELETE /ships/:id`
  - Delete a ship by its `id`.

## Validation and Error Handling
- `name`: required string
- `email`: required, valid email format
- `dateTime`: optional ISO date-time string
- The API returns appropriate HTTP status codes such as 400 for bad requests and 404 when ship is not found.

## Testing with Postman
- Import the provided Postman collection to test all endpoints.
- The collection includes example requests and tests for success and failure cases.

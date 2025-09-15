# Task Manager API

A simple RESTful API built with **Node** and **Express** to manage tasks.  
Supports basic CRUD operations (Create, Read, Update, Delete) on an in-memory task list.

---

# Overview
This API allows you to:
- View all tasks
- Retrieve a single task by ID
- Create new tasks
- Update existing tasks
- Delete tasks

The data is stored in an in-memory array called tasks.  
Each task has:
```json
{
  "id": "Number",
  "title": "String",
  "description": "String",
  "completed": "Boolean"
}
```

---

# Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/airtribe-projects/task-manager-api-namancherwatta
   cd repo-folder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   node app.js        # or npm start
   ```
   The API will be running at **http://localhost:3000**

---

# API Endpoints

### 1. Get All Tasks
- **URL:** `GET /tasks`
- **Response:** 200 OK  
  Returns an array of all tasks.

**Test with curl:**
```bash
curl http://localhost:3000/tasks
```

---

### 2. Get Task by ID
- **URL:** `GET /tasks/:id`
- **Response:**
  - `200 OK` with the task object
  - `404 Not Found` if the task doesn’t exist

**Example:**
```bash
curl http://localhost:3000/tasks/1
```

---

### 3. Create a Task
- **URL:** `POST /tasks`
- **Body (JSON):**
```json
{
  "title": "My new task",
  "description": "Describe the task",
  "completed": false
}
```
- **Response:**
  - `201 Created` with the new task
  - `400 Bad Request` if required fields are missing or `completed` is not a boolean

**Example:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New","description":"Something","completed":false}'
```

---

### 4. Update a Task
- **URL:** `PUT /tasks/:id`
- **Body (JSON):** Any fields to update:
```json
{
  "title": "Updated title",
  "completed": true
}
```
- **Response:**
  - `200 OK` with the updated task
  - `404 Not Found` if the task doesn’t exist

**Example:**
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

---

### 5. Delete a Task
- **URL:** `DELETE /tasks/:id`
- **Response:**
  - `200 OK` with a confirmation message
  - `404 Not Found` if the task doesn’t exist

**Example:**
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

---

# Testing
You can test all endpoints using:
- **cURL** commands shown above or using Postman
- **Test** run a test file present in this repo by running below command
  ```bash
  npm test
  ```

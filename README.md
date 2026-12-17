# Employee Management System

REST API for managing employees — Node.js + Express + MongoDB (Mongoose).

## Run

```bash
npm install
npm run dev   # nodemon (auto-restart), or: npm start
```

Requires the local MongoDB service running (`MongoDB`, port 27017). Database: `ems`.

## API

Base URL: `http://localhost:5000/api/employees`

| Method | Endpoint | Action |
|--------|----------|--------|
| POST | `/` | Create employee |
| GET | `/` | List all employees |
| GET | `/:id` | Get one employee |
| PUT | `/:id` | Update employee |
| DELETE | `/:id` | Delete employee |

Employee fields: `name` (required), `email` (required, unique), `position` (required), `department` (required), `salary` (number, required, ≥ 0).

### Example

```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha","email":"asha@corp.com","position":"Analyst","department":"IT","salary":45000}'
```

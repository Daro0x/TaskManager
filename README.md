# TaskManager API

REST API for personal task management built with ASP.NET Core 9 and PostgreSQL.

## 🚀 Live Demo

API URL: https://taskmanager-production-6cc1.up.railway.app

Documentation: https://taskmanager-production-6cc1.up.railway.app/scalar/v1

## Technologies

- .NET 9
- ASP.NET Core Web API
- Entity Framework Core 9
- PostgreSQL
- Scalar (API documentation)

## Endpoints

| Method    | Route             | Description               |
|-----------|-------------------|---------------------------|
|   GET     | /api/tasks        | Get all tasks             |
|   GET     | /api/tasks/{id}   | Get a task by ID          |
|   POST    | /api/tasks        | Create a new task         |
|   PUT     | /api/tasks/{id}   | Update an existing task   |
|   DELETE  | /api/tasks/{id}   | Delete a task             |

## Data Model

```json
{
  "titulo": "My task",
  "comentario": "Optional description",
  "fecha": "2026-06-10",
  "hora": "10:00:00",
  "lugar": "Home",
  "frecuencia": 0,
  "prioridad": 1
}
```

### Frequency
| Value | Description   |
|-------|---------------|
|   0   | Once          |
|   1   | Daily         |
|   2   | Weekly        |
|   3   | Monthly       |

### Priority
| Value | Description   |
|-------|---------------|
|   0   | Low           |
|   1   | Medium        |
|   2   | High          |

## Running Locally

### Requirements
- .NET 9 SDK
- PostgreSQL

### Steps

1. Clone the repository
```bash
git clone https://github.com/Daro0x/TaskManager.git
```

2. Configure the connection string in `appsettings.json`
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=taskmanager;Username=postgres;Password=postgres"
  }
}
```

3. Apply migrations
```bash
dotnet ef database update
```

4. Run the project
```bash
dotnet run
```

5. Open the documentation in the browser
```
http://localhost:5094/scalar/v1
```

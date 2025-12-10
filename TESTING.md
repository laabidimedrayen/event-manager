# Event Management SOA - Quick Reference

## 🚀 Quick Start

### Start All Services
```bash
start-all.bat
```

This will start:
- Events Service on http://localhost:3001
- Notifications Service on http://localhost:3002  
- API Gateway on http://localhost:3000

---

## 🧪 Testing Options

### 1. Web Interface (Easiest)
Open in browser: `test-interface.html`
- Visual interface
- Real-time testing
- Service health monitoring

### 2. Automated Tests
```bash
node test-api.js
```
- Runs all tests automatically
- Color-coded results
- Comprehensive coverage

### 3. Manual Testing
```bash
# Check health
curl http://localhost:3000/health

# Create event
curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d "{\"title\":\"My Event\",\"description\":\"Test\",\"date\":\"2025-06-01\",\"location\":\"Paris\",\"capacity\":100}"

# Get all events
curl http://localhost:3000/api/events
```

---

## 📡 API Endpoints

### Gateway
- `GET /` - Service info
- `GET /health` - Health check

### Events (via Gateway)
- `GET /api/events` - List all events
- `GET /api/events/:id` - Get specific event
- `POST /api/events` - Create event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Notifications (via Gateway)
- `POST /api/notify/email` - Send email
- `POST /api/notify/sms` - Send SMS
- `GET /api/notify/status/:id` - Check status

### Registration (via Gateway)
- `POST /api/register` - Register for event

---

## 📝 Example Requests

### Create Event
```json
POST /api/events
{
  "title": "Tech Conference 2025",
  "description": "Annual technology conference",
  "date": "2025-03-15",
  "location": "Paris",
  "capacity": 200
}
```

### Register for Event
```json
POST /api/register
{
  "eventId": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+33612345678"
}
```

### Send Email
```json
POST /api/notify/email
{
  "to": "user@example.com",
  "subject": "Event Reminder",
  "message": "Your event is tomorrow!",
  "eventId": 1
}
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         API Gateway (Port 3000)             │
│  - Routes requests to microservices         │
│  - Orchestrates registration workflow       │
└─────────────┬───────────────────────────────┘
              │
      ┌───────┴────────┐
      │                │
      ▼                ▼
┌──────────────┐  ┌──────────────────┐
│Events Service│  │Notifications Svc │
│ (Port 3001)  │  │   (Port 3002)    │
│- CRUD events │  │- Email/SMS       │
└──────────────┘  └──────────────────┘
```

---

## ✅ Test Results

All 21 tests passed:
- ✅ Health checks (4/4)
- ✅ Gateway info (2/2)
- ✅ Events CRUD (6/6)
- ✅ Notifications (5/5)
- ✅ Registration workflow (4/4)

---

## 📂 Project Files

- `api-gateway/gateway.js` - API Gateway
- `events-service/server.js` - Events Service
- `notifications-service/server.js` - Notifications Service
- `test-interface.html` - Web testing interface
- `test-api.js` - Automated test script
- `start-all.bat` - Start all services

---

## 🔧 Troubleshooting

### Services won't start
- Check if ports 3000, 3001, 3002 are available
- Make sure Node.js is installed
- Run `npm install` in each service directory

### Tests fail
- Ensure all services are running
- Check `http://localhost:3000/health`
- Review console output for errors

### CORS errors
- CORS is enabled on all services
- Make sure you're using the correct ports

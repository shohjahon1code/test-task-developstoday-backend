# Country Info App - Backend API

A comprehensive NestJS backend application providing country information and holiday calendar management with authentication system.

## 🌟 Features

- **🌍 Country Information API**: Get available countries and detailed information
  - List all available countries
  - Country borders, population data, and flag images
  - Integration with Date Nager and Countries Now APIs

- **📅 Holiday Calendar Management**: Manage user holiday calendars  
  - Add national holidays to user calendars
  - Filter specific holidays or add all holidays for a year
  - Prevent duplicate holiday entries
  - Retrieve user holiday collections

- **🔐 Authentication System**: JWT-based authentication
  - OTP verification via SMS and Email  
  - Secure user registration and login
  - Protected endpoints with Bearer token

- **📚 API Documentation**: Complete Swagger/OpenAPI documentation
- **⚡ Modern Architecture**: Clean code structure with TypeScript
- **🛡️ Error Handling**: Comprehensive error handling and validation
- **📊 Database**: MongoDB integration with Mongoose ODM

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd country-info-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Environment Setup:**
Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=mongodb+srv://your-username:password@cluster.mongodb.net/country-info

# External APIs
DATE_NAGER_API_BASE_URL=https://date.nager.at/api/v3
COUNTRIES_NOW_API_BASE_URL=https://countriesnow.space/api/v0.1

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-secure
JWT_EXPIRES_IN=7d

# API Documentation
DOCS_PASSWORD=admin123

# Server Configuration
PORT=3000
NODE_ENV=development
```

4. **Start the application:**
```bash
# Development mode with hot reload
npm run start:dev

# Production build and start
npm run build
npm run start:prod
```

## 📖 API Documentation

### 🔗 Interactive Swagger Documentation
Access the complete interactive API documentation:

**URL**: `http://localhost:3000/api/docs`

**Credentials**:
- **Username**: `admin`  
- **Password**: `admin123` (or your DOCS_PASSWORD value)

The Swagger UI provides:
- 📋 Complete endpoint documentation
- 🧪 Interactive API testing
- 📝 Request/response schemas
- 🔑 Authentication examples

## 🛠️ API Endpoints

### 🌍 Countries API

#### GET `/api/countries`
**Description**: Retrieve all available countries

**Response Example**:
```json
{
  "data": [
    {
      "countryCode": "US",
      "name": "United States"
    },
    {
      "countryCode": "CA", 
      "name": "Canada"
    }
  ]
}
```

#### GET `/api/countries/{code}`
**Description**: Get detailed country information

**Parameters**:
- `code` (path): Country code (e.g., US, CA, UA)

**Response Example**:
```json
{
  "data": {
    "borders": [
      {
        "commonName": "Canada",
        "officialName": "Canada", 
        "countryCode": "CA",
        "region": "Americas"
      }
    ],
    "population": {
      "country": "United States",
      "populationCounts": [
        {
          "year": 2023,
          "value": 331900000
        }
      ]
    },
    "flag": {
      "name": "United States",
      "flag": "https://flagcdn.com/us.png",
      "iso2": "US",
      "iso3": "USA"  
    }
  }
}
```

### 📅 Holiday Calendar API

#### POST `/api/calendar/{user_id}/holidays`
**Description**: Add national holidays to user calendar

**Authentication**: Required (Bearer Token)

**Parameters**:
- `user_id` (path): MongoDB ObjectId of the user

**Request Body**:
```json
{
  "countryCode": "US",
  "year": 2025,
  "holidays": ["New Year's Day", "Independence Day", "Christmas Day"]
}
```

**Response Example**:
```json
{
  "data": {
    "message": "Successfully added 3 holiday(s) to the calendar",
    "addedHolidays": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "userId": "507f1f77bcf86cd799439012", 
        "countryCode": "US",
        "year": 2025,
        "name": "New Year's Day",
        "localName": "New Year's Day",
        "date": "2025-01-01",
        "global": true,
        "counties": [],
        "launchYear": null,
        "types": ["Public"],
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

#### GET `/api/calendar/{user_id}/holidays`
**Description**: Retrieve all holidays in user calendar

**Authentication**: Required (Bearer Token)

**Response Example**:
```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "userId": "507f1f77bcf86cd799439012",
      "countryCode": "US", 
      "year": 2025,
      "name": "New Year's Day",
      "localName": "New Year's Day",
      "date": "2025-01-01",
      "global": true,
      "counties": [],
      "launchYear": null,
      "types": ["Public"]
    }
  ]
}
```

### 🔐 Authentication API

#### POST `/api/auth/otp/phone-number`
**Description**: Send OTP to phone number

**Request Body**:
```json
{
  "phone_number": "+1234567890"
}
```

**Response Example**:
```json
{
  "data": {
    "code_hash": "abc123def456",
    "auth_method": "phone-number",
    "phone_number": "+1234567890",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "code": 123456
}
```

#### POST `/api/auth/otp/email`  
**Description**: Send OTP to email

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

#### POST `/api/auth/signin`
**Description**: Sign in with OTP

**Request Body**:
```json
{
  "phone_number": "+1234567890",
  "code": 123456,
  "code_hash": "abc123def456"
}
```

**Response Example**:
```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

## 🏗️ Project Architecture

```
src/
├── api/                          # API modules
│   ├── auth/                     # Authentication module
│   │   ├── auth.controller.ts    # Auth endpoints
│   │   ├── auth.service.ts       # Auth business logic
│   │   ├── auth.module.ts        # Auth module config
│   │   ├── auth.guard.ts         # JWT guard
│   │   └── dto/                  # Auth DTOs
│   ├── calendar/                 # Holiday calendar module
│   │   ├── calendar.controller.ts
│   │   ├── calendar.service.ts  
│   │   ├── calendar.module.ts
│   │   └── dto/
│   └── countries/                # Countries information module
│       ├── countries.controller.ts
│       ├── countries.service.ts
│       ├── countries.module.ts
│       └── dto/
├── common/                       # Shared utilities
│   ├── decorators/               # Custom decorators
│   ├── filters/                  # Exception filters
│   ├── interceptors/             # Response interceptors
│   └── utils/                    # Helper utilities
├── models/                       # Database schemas
│   ├── user.schema.ts
│   ├── otp.schema.ts
│   └── holiday-event.schema.ts
├── services/                     # Global services
│   ├── email.service.ts
│   └── sms.service.ts
├── config.ts                     # Configuration management
├── main.ts                       # Application bootstrap
└── app.module.ts                 # Root module
```

## 🔧 Development

### Code Quality Tools
```bash
# Linting
npm run lint
npm run lint --fix

# Code formatting  
npm run format

# Build
npm run build
```

### Testing
```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🛡️ Authentication Usage

1. **Get OTP**: Call `/api/auth/otp/phone-number` or `/api/auth/otp/email`
2. **Sign In**: Use received OTP with `/api/auth/signin`
3. **Use Token**: Include in Authorization header: `Bearer your-jwt-token`

**Protected Endpoints**:
- All `/api/calendar/*` endpoints require authentication
- Countries endpoints are public

## 🌐 External API Integration

| Service | Purpose | Documentation |
|---------|---------|---------------|
| **Date Nager API** | Country info, borders, holidays | [docs](https://date.nager.at/swagger/index.html) |
| **Countries Now API** | Population data, flag images | [docs](https://documenter.getpostman.com/view/1134062/T1LJjU52) |

## ⚙️ Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `DATABASE_URL` | MongoDB connection string | ✅ | - |
| `DATE_NAGER_API_BASE_URL` | Date Nager API base URL | ✅ | - |
| `COUNTRIES_NOW_API_BASE_URL` | Countries Now API base URL | ✅ | - |
| `JWT_SECRET` | JWT signing secret | ✅ | - |
| `JWT_EXPIRES_IN` | JWT token expiration | ❌ | `7d` |
| `DOCS_PASSWORD` | Swagger docs password | ✅ | - |
| `PORT` | Server port | ❌ | `3000` |
| `NODE_ENV` | Environment mode | ❌ | `development` |

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start:prod
```

### Docker (Optional)
```bash
docker build -t country-info-app .
docker run -p 3000:3000 country-info-app
```

## 📋 API Response Format

All API responses follow a consistent structure:

**Success Response**:
```json
{
  "data": { /* actual data */ },
  "message": "Success message (optional)"
}
```

**Error Response**:
```json
{
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/countries/XX",
  "method": "GET", 
  "message": "Error description",
  "error": "Error type"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the UNLICENSED License.

---

## 🔗 Quick Links

- **📚 Swagger Documentation**: `http://localhost:3000/api/docs`
- **🌐 Date Nager API**: https://date.nager.at/api/v3
- **🏳️ Countries Now API**: https://countriesnow.space/api/v0.1
- **🚀 NestJS Documentation**: https://nestjs.com

---

**Made with ❤️ using NestJS, TypeScript, and MongoDB**
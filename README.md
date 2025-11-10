# Weather Backend

A RESTful API service that provides weather information.

## Description

This backend service provides weather data through a REST API interface. It allows users to query current weather conditions for different locations.

## Setup

1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Set up environment variables:
   - Create a `.env` file
   - Add required environment variables (see `.env.example`)

## Usage

To start the server:

```bash
npm run start
```

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

- `GET /api/weather/current/:city` - Get current weather for a specific city

## Dependencies

- Node.js
- Express.js
- TypeScript
- dotenv
- axios

## License

MIT

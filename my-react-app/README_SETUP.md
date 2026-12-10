# Resume Optimizer - MongoDB & OpenAI Integration

## Setup Instructions

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- OpenAI API key

### Environment Variables.

Create `.env` file in the root directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume_optimizer
OPENAI_API_KEY=your_openai_api_key
```

Create `.env.local` file for frontend:
```
VITE_API_URL=http://localhost:5000/api
VITE_MONGODB_URI=mongodb://localhost:27017/resume_optimizer
VITE_OPENAI_API_KEY=your_openai_api_key
```

### Installation

1. Install dependencies:
```bash
npm install
```

2. Ensure MongoDB is running:
```bash
mongod
```

### Running the Application

#### Development Mode (Both Frontend & Backend)
```bash
npm run dev:all
```

This runs:
- Frontend Vite dev server on `http://localhost:5173`
- Backend Express server on `http://localhost:5000`

#### Frontend Only
```bash
npm run dev
```

#### Backend Only
```bash
npm run server
```

### Project Structure

```
my-react-app/
├── server/
│   ├── server.js                 # Express server setup
│   ├── models/
│   │   └── Resume.js            # MongoDB Resume schema
│   ├── routes/
│   │   └── resumeRoutes.js       # API routes
│   └── services/
│       └── openaiService.js      # OpenAI integration
├── src/
│   ├── components/               # React components
│   ├── pages/
│   │   └── Dashboard.jsx         # Main dashboard
│   ├── services/
│   │   └── openaiService.js      # Client-side API service
│   └── utils/                    # Utility functions
├── .env                          # Server environment variables
├── .env.local                    # Client environment variables
└── package.json
```

### API Endpoints

- `POST /api/resumes/analyze` - Analyze resume with OpenAI
- `GET /api/resumes` - Get all resumes
- `GET /api/resumes/:id` - Get single resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume

### Features

✅ Resume upload and analysis with OpenAI
✅ MongoDB storage for resume data
✅ ATS score calculation
✅ Skill detection and categorization
✅ Personalized suggestions
✅ Error handling and validation

### Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Verify connection string format

**OpenAI API Error:**
- Verify API key is correct and has credits
- Check internet connection
- Review OpenAI API documentation

**CORS Error:**
- Ensure backend is running on port 5000
- Check VITE_API_URL is correctly set
- Verify backend has CORS enabled

### Technology Stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **AI:** OpenAI API
- **Styling:** CSS

### License

MIT

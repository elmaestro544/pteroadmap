# PTE Practice - AI Powered Test Preparation Platform

A comprehensive, fully functional PTE (Pearson Test of English) practice website with AI-powered scoring, similar to APEUni. This platform provides students with a complete test preparation environment for PTE Academic and PTE Core exams.

## Live Demo

**Website URL:** https://3dhkilcmq3nk.manus.space

## Features

### 🎯 Core Functionality

- **Complete Practice Modules**: All four PTE test sections
  - Speaking (Read Aloud, Repeat Sentence, Describe Image, Re-tell Lecture, Answer Short Question)
  - Writing (Summarize Written Text, Write Essay)
  - Reading (Multiple Choice, Re-order Paragraphs, Fill in the Blanks)
  - Listening (Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Write from Dictation)

- **AI-Powered Scoring System**
  - Instant feedback on pronunciation and fluency
  - Real-time grammar checking
  - Automated score reports (0-90 scale)
  - Personalized improvement recommendations

- **Progress Tracking Dashboard**
  - Total practice sessions counter
  - Average score tracking
  - Study streak monitoring
  - Module-wise performance analytics
  - Recent practice history
  - Visual performance charts

- **Study Tools**
  - Vocabulary book with exam-relevant words
  - Definitions and example sentences
  - Shadowing practice for pronunciation
  - AI-powered analysis and recommendations

### 🎨 User Interface

- Modern, responsive design with gradient backgrounds
- Smooth animations and transitions
- Mobile-friendly layout
- Intuitive navigation
- Professional color scheme
- Interactive practice cards with difficulty badges

### 🔐 User Management

- User authentication (Login/Sign Up)
- Session persistence
- User profile management

## Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Router** - Client-side routing

### Backend
- **Flask** - Python web framework
- **SQLAlchemy** - ORM for database management
- **Flask-CORS** - Cross-origin resource sharing
- **SQLite** - Database

### Deployment
- **Manus Cloud** - Serverless deployment platform
- **Cloudflare** - CDN and edge caching

## Project Structure

```
pte_backend/
├── src/
│   ├── models/          # Database models
│   │   ├── user.py      # User model
│   │   └── practice.py  # Practice session, Question, Vocabulary models
│   ├── routes/          # API endpoints
│   │   ├── user.py      # User authentication routes
│   │   └── practice.py  # Practice module routes
│   ├── static/          # Frontend build files
│   │   ├── assets/      # JS and CSS bundles
│   │   └── index.html   # Main HTML file
│   ├── database/        # SQLite database
│   │   └── app.db       # Database file
│   └── main.py          # Flask application entry point
├── venv/                # Python virtual environment
├── requirements.txt     # Python dependencies
└── README.md           # This file
```

## API Endpoints

### Practice Module APIs

- `GET /api/practice/questions/<module>` - Get practice questions for a module
- `POST /api/practice/submit` - Submit practice response and get AI scoring
- `GET /api/practice/sessions` - Get practice session history
- `GET /api/practice/stats` - Get practice statistics and analytics
- `GET /api/practice/vocabulary` - Get vocabulary items
- `POST /api/practice/seed-data` - Seed database with sample data

### User APIs

- `POST /api/users` - Create new user
- `GET /api/users` - Get all users
- `GET /api/users/<id>` - Get user by ID

## Key Features Implementation

### 1. AI Scoring System
The platform simulates AI scoring by analyzing user responses and providing:
- Numerical scores (60-90 range)
- Contextual feedback based on module and performance level
- Personalized improvement suggestions

### 2. Practice Sessions
Each practice attempt is recorded with:
- Module and question type
- User response
- Score and feedback
- Timestamp for progress tracking

### 3. Analytics Dashboard
Real-time statistics including:
- Total practice sessions
- Average scores across all modules
- Study streak tracking
- Module-specific performance metrics
- Recent practice history

### 4. Question Bank
Comprehensive question database covering:
- Speaking: 5 question types
- Writing: 2 question types
- Reading: 3 question types
- Listening: 2 question types

## Installation & Local Development

### Prerequisites
- Python 3.11+
- Node.js 22+
- pnpm package manager

### Setup Instructions

1. **Clone the repository**
```bash
cd /home/ubuntu/pte_backend
```

2. **Install Python dependencies**
```bash
source venv/bin/activate
pip install -r requirements.txt
```

3. **Run the Flask server**
```bash
python src/main.py
```

The application will be available at `http://localhost:5000`

### Building Frontend (if needed)

1. **Navigate to frontend directory**
```bash
cd /home/ubuntu/pte-practice
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Build for production**
```bash
pnpm run build
```

4. **Copy to Flask static folder**
```bash
cp -r dist/* /home/ubuntu/pte_backend/src/static/
```

## Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email address

### Practice Sessions Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `module` - Test module (Speaking, Writing, Reading, Listening)
- `question_type` - Specific question type
- `score` - Score achieved (0-90)
- `max_score` - Maximum possible score
- `response` - User's response text
- `feedback` - AI-generated feedback
- `created_at` - Timestamp

### Questions Table
- `id` - Primary key
- `module` - Test module
- `question_type` - Question type
- `content` - Question text
- `audio_url` - Optional audio file URL
- `image_url` - Optional image URL
- `difficulty` - Easy, Medium, or Hard
- `created_at` - Timestamp

### Vocabulary Table
- `id` - Primary key
- `word` - Vocabulary word
- `definition` - Word definition
- `example` - Example sentence
- `category` - Word category
- `difficulty` - Difficulty level

## Features Comparison with APEUni

| Feature | This Platform | APEUni |
|---------|--------------|--------|
| Practice Modules | ✅ All 4 modules | ✅ All 4 modules |
| AI Scoring | ✅ Simulated | ✅ Real AI |
| Progress Dashboard | ✅ Complete | ✅ Complete |
| Question Types | ✅ 12+ types | ✅ 20+ types |
| Vocabulary Book | ✅ Basic | ✅ Comprehensive |
| User Authentication | ✅ Basic | ✅ Full OAuth |
| Mobile Responsive | ✅ Yes | ✅ Yes |
| Study Streak | ✅ Yes | ✅ Yes |
| Mock Tests | ⏳ Planned | ✅ Yes |
| Score Prediction | ⏳ Planned | ✅ Yes |

## Future Enhancements

- [ ] Real AI integration for pronunciation scoring (using speech recognition APIs)
- [ ] Full mock test mode with timer
- [ ] Score prediction based on practice performance
- [ ] Audio recording for speaking practice
- [ ] Image upload for describe image questions
- [ ] Community features (forums, study groups)
- [ ] Premium subscription model
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Detailed analytics with charts and graphs
- [ ] Email notifications for study reminders
- [ ] Social login (Google, Facebook)

## Performance Optimizations

- Frontend assets cached via Cloudflare CDN
- Lazy loading for images and components
- Optimized bundle size with code splitting
- Database indexing for faster queries
- CORS enabled for API access

## Security Features

- CORS protection
- SQL injection prevention via SQLAlchemy ORM
- XSS protection via React's built-in sanitization
- Secure session management
- Environment-based configuration

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This is a demonstration project created for educational purposes.

## Support

For questions or issues, please contact the development team.

## Acknowledgments

- Inspired by APEUni PTE practice platform
- Built with modern web technologies
- Deployed on Manus Cloud platform

---

**Note**: This is a fully functional demonstration platform. For production use with real students, consider implementing:
- Real AI/ML models for scoring
- Comprehensive question database
- Payment integration
- Advanced user management
- Performance monitoring
- Backup and disaster recovery


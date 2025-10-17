import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  BookOpen, 
  Mic, 
  PenTool, 
  Eye, 
  Headphones, 
  BarChart3, 
  User, 
  LogIn, 
  LogOut,
  Home,
  GraduationCap,
  Sparkles,
  ChevronRight,
  PlayCircle,
  CheckCircle,
  Trophy,
  Target,
  Zap
} from 'lucide-react'
import './App.css'

// Home Page Component
function HomePage() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                <Sparkles className="inline w-4 h-4 mr-2" />
                New AI-Powered Scoring
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Practice PTE Academic & PTE Core with AI Scorings
                <span className="text-yellow-300"> for FREE</span>
              </h1>
              <p className="text-xl text-white/90">
                Join 100,000+ PTE test takers to practice with our advanced AI scoring system
              </p>
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8 py-6 text-lg"
                  onClick={() => navigate('/practice')}
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Practice Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg"
                  onClick={() => navigate('/login')}
                >
                  Sign Up Free
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-300 w-6 h-6" />
                    <span className="text-lg">AI-powered pronunciation analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-300 w-6 h-6" />
                    <span className="text-lg">Real-time grammar checking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-300 w-6 h-6" />
                    <span className="text-lg">Instant score reports</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-300 w-6 h-6" />
                    <span className="text-lg">Sync across all devices</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our PTE Platform?</h2>
            <p className="text-xl text-gray-600">Advanced AI technology meets comprehensive test preparation</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="w-12 h-12 text-yellow-500 mb-4" />
                <CardTitle>AI Scoring Engine</CardTitle>
                <CardDescription>
                  Get instant feedback on your speaking pronunciation, fluency, and writing grammar with our advanced AI scoring system
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="w-12 h-12 text-blue-500 mb-4" />
                <CardTitle>Comprehensive Practice</CardTitle>
                <CardDescription>
                  Access all PTE question types including Speaking, Writing, Reading, and Listening modules with unlimited practice
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Trophy className="w-12 h-12 text-purple-500 mb-4" />
                <CardTitle>Track Your Progress</CardTitle>
                <CardDescription>
                  Monitor your improvement with detailed analytics, score history, and personalized recommendations
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Practice Modules Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Practice All PTE Modules</h2>
            <p className="text-xl text-gray-600">Master every question type with our interactive practice tools</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/practice/speaking')}>
              <CardHeader className="text-center">
                <Mic className="w-16 h-16 mx-auto mb-4 text-red-500" />
                <CardTitle>Speaking</CardTitle>
                <CardDescription>
                  Read Aloud, Repeat Sentence, Describe Image, Re-tell Lecture, Answer Short Question
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/practice/writing')}>
              <CardHeader className="text-center">
                <PenTool className="w-16 h-16 mx-auto mb-4 text-blue-500" />
                <CardTitle>Writing</CardTitle>
                <CardDescription>
                  Summarize Written Text, Write Essay with AI grammar and spelling checks
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/practice/reading')}>
              <CardHeader className="text-center">
                <Eye className="w-16 h-16 mx-auto mb-4 text-green-500" />
                <CardTitle>Reading</CardTitle>
                <CardDescription>
                  Multiple Choice, Re-order Paragraphs, Fill in the Blanks
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/practice/listening')}>
              <CardHeader className="text-center">
                <Headphones className="w-16 h-16 mx-auto mb-4 text-purple-500" />
                <CardTitle>Listening</CardTitle>
                <CardDescription>
                  Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Write from Dictation
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Study Tools Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">PTE Study Tools</h2>
            <p className="text-xl text-gray-600">Enhance your preparation with specialized tools</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="w-12 h-12 text-orange-500 mb-4" />
                <CardTitle>Vocab Book</CardTitle>
                <CardDescription>
                  Contains 90% of exam vocabulary with definitions, examples, and practice exercises
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Mic className="w-12 h-12 text-blue-500 mb-4" />
                <CardTitle>Shadowing Practice</CardTitle>
                <CardDescription>
                  Improve your Read Aloud pronunciation and fluency in just 14 days
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="w-12 h-12 text-green-500 mb-4" />
                <CardTitle>AI Analysis</CardTitle>
                <CardDescription>
                  Get accurate score report analysis and personalized improvement recommendations
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Ace Your PTE Exam?</h2>
          <p className="text-xl mb-8">Join thousands of successful test takers who achieved their target scores</p>
          <Button 
            size="lg" 
            className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-12 py-6 text-lg"
            onClick={() => navigate('/practice')}
          >
            Start Practicing Now
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}

// Practice Page Component
function PracticePage() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Practice Modules</h1>
        
        <Tabs defaultValue="speaking" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl">
            <TabsTrigger value="speaking">Speaking</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
            <TabsTrigger value="reading">Reading</TabsTrigger>
            <TabsTrigger value="listening">Listening</TabsTrigger>
          </TabsList>
          
          <TabsContent value="speaking" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="w-6 h-6 text-red-500" />
                  Speaking Practice
                </CardTitle>
                <CardDescription>Practice all speaking question types with AI scoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <QuestionTypeCard 
                  title="Read Aloud" 
                  description="Read a text passage aloud with proper pronunciation and fluency"
                  difficulty="Hard"
                />
                <QuestionTypeCard 
                  title="Repeat Sentence" 
                  description="Listen and repeat the sentence exactly as you hear it"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Describe Image" 
                  description="Describe the image in detail within 40 seconds"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Re-tell Lecture" 
                  description="Listen to a lecture and retell it in your own words"
                  difficulty="Hard"
                />
                <QuestionTypeCard 
                  title="Answer Short Question" 
                  description="Answer the question with one or a few words"
                  difficulty="Easy"
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="writing" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="w-6 h-6 text-blue-500" />
                  Writing Practice
                </CardTitle>
                <CardDescription>Improve your writing with AI grammar and spelling checks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <QuestionTypeCard 
                  title="Summarize Written Text" 
                  description="Summarize the passage in one sentence (5-75 words)"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Write Essay" 
                  description="Write a 200-300 word essay on the given topic"
                  difficulty="Hard"
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reading" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-6 h-6 text-green-500" />
                  Reading Practice
                </CardTitle>
                <CardDescription>Master all reading question types</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <QuestionTypeCard 
                  title="Multiple Choice (Single Answer)" 
                  description="Select the single correct answer from the options"
                  difficulty="Easy"
                />
                <QuestionTypeCard 
                  title="Multiple Choice (Multiple Answers)" 
                  description="Select all correct answers from the options"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Re-order Paragraphs" 
                  description="Arrange the paragraphs in the correct order"
                  difficulty="Hard"
                />
                <QuestionTypeCard 
                  title="Fill in the Blanks (Drag and Drop)" 
                  description="Drag and drop words to fill in the blanks"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Fill in the Blanks (Dropdown)" 
                  description="Select the correct word from dropdown menus"
                  difficulty="Medium"
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="listening" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="w-6 h-6 text-purple-500" />
                  Listening Practice
                </CardTitle>
                <CardDescription>Practice listening comprehension with audio recordings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <QuestionTypeCard 
                  title="Summarize Spoken Text" 
                  description="Listen to the audio and write a 50-70 word summary"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Multiple Choice (Single/Multiple)" 
                  description="Answer multiple choice questions based on the audio"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Fill in the Blanks" 
                  description="Fill in the missing words while listening"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Highlight Incorrect Words" 
                  description="Identify words that differ from the audio"
                  difficulty="Medium"
                />
                <QuestionTypeCard 
                  title="Write from Dictation" 
                  description="Write the sentence exactly as you hear it"
                  difficulty="Easy"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Question Type Card Component
function QuestionTypeCard({ title, description, difficulty }) {
  const difficultyColors = {
    'Easy': 'bg-green-100 text-green-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'Hard': 'bg-red-100 text-red-800'
  }
  
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg">{title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[difficulty]}`}>
          {difficulty}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-3">{description}</p>
      <Button size="sm" className="w-full">
        <PlayCircle className="mr-2 h-4 w-4" />
        Start Practice
      </Button>
    </div>
  )
}

// Login Page Component
function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-100 to-blue-100">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {isLogin ? 'Login to Your Account' : 'Create Your Account'}
          </CardTitle>
          <CardDescription className="text-center">
            {isLogin ? 'Welcome back! Please login to continue.' : 'Join thousands of PTE test takers'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <input 
              type="email" 
              placeholder="your.email@example.com" 
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Confirm Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}
          <Button className="w-full" size="lg">
            {isLogin ? 'Login' : 'Sign Up'}
          </Button>
          <div className="text-center text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-purple-600 font-semibold hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Dashboard Page Component
function DashboardPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Total Practice Sessions</CardTitle>
              <div className="text-3xl font-bold">127</div>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Average Score</CardTitle>
              <div className="text-3xl font-bold">72/90</div>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Study Streak</CardTitle>
              <div className="text-3xl font-bold">15 days</div>
            </CardHeader>
          </Card>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Practice</CardTitle>
              <CardDescription>Your latest practice sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <PracticeHistoryItem module="Speaking" type="Read Aloud" score="78/90" date="2 hours ago" />
                <PracticeHistoryItem module="Writing" type="Essay" score="65/90" date="5 hours ago" />
                <PracticeHistoryItem module="Reading" type="Fill in Blanks" score="82/90" date="1 day ago" />
                <PracticeHistoryItem module="Listening" type="Write from Dictation" score="88/90" date="1 day ago" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Performance by Module</CardTitle>
              <CardDescription>Your strengths and areas for improvement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <PerformanceBar module="Speaking" score={72} color="bg-red-500" />
                <PerformanceBar module="Writing" score={68} color="bg-blue-500" />
                <PerformanceBar module="Reading" score={80} color="bg-green-500" />
                <PerformanceBar module="Listening" score={85} color="bg-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function PracticeHistoryItem({ module, type, score, date }) {
  return (
    <div className="flex justify-between items-center py-2 border-b last:border-0">
      <div>
        <div className="font-semibold">{module} - {type}</div>
        <div className="text-sm text-gray-500">{date}</div>
      </div>
      <div className="font-bold text-purple-600">{score}</div>
    </div>
  )
}

function PerformanceBar({ module, score, color }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="font-medium">{module}</span>
        <span className="font-bold">{score}/90</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${(score/90)*100}%` }}></div>
      </div>
    </div>
  )
}

// Navigation Component
function Navigation() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  
  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-purple-600">
            <GraduationCap className="w-8 h-8" />
            PTE Practice
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 hover:text-purple-600 transition-colors">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <Link to="/practice" className="flex items-center gap-2 hover:text-purple-600 transition-colors">
              <BookOpen className="w-4 h-4" />
              Practice
            </Link>
            <Link to="/dashboard" className="flex items-center gap-2 hover:text-purple-600 transition-colors">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={() => setIsLoggedIn(false)}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/:module" element={<PracticePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
        
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">PTE Practice</h3>
              <p className="text-gray-400 text-sm">
                Your trusted platform for PTE Academic & PTE Core preparation with AI-powered scoring
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Practice</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/practice/speaking" className="hover:text-white">Speaking</Link></li>
                <li><Link to="/practice/writing" className="hover:text-white">Writing</Link></li>
                <li><Link to="/practice/reading" className="hover:text-white">Reading</Link></li>
                <li><Link to="/practice/listening" className="hover:text-white">Listening</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Study Materials</a></li>
                <li><a href="#" className="hover:text-white">Exam Tips</a></li>
                <li><a href="#" className="hover:text-white">PTE Guide</a></li>
                <li><a href="#" className="hover:text-white">Vocab Book</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: support@ptepractice.com</li>
                <li>Telegram: @ptepractice</li>
                <li><a href="#" className="hover:text-white">Terms of Use</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>© 2025 PTE Practice. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App


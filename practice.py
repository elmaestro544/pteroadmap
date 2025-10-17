from datetime import datetime
from src.models.user import db

class PracticeSession(db.Model):
    """Model for storing practice session data"""
    __tablename__ = 'practice_sessions'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    module = db.Column(db.String(50), nullable=False)  # Speaking, Writing, Reading, Listening
    question_type = db.Column(db.String(100), nullable=False)  # Read Aloud, Essay, etc.
    score = db.Column(db.Integer, nullable=True)
    max_score = db.Column(db.Integer, default=90)
    response = db.Column(db.Text, nullable=True)
    feedback = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'module': self.module,
            'question_type': self.question_type,
            'score': self.score,
            'max_score': self.max_score,
            'response': self.response,
            'feedback': self.feedback,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Question(db.Model):
    """Model for storing practice questions"""
    __tablename__ = 'questions'
    
    id = db.Column(db.Integer, primary_key=True)
    module = db.Column(db.String(50), nullable=False)
    question_type = db.Column(db.String(100), nullable=False)
    content = db.Column(db.Text, nullable=False)
    audio_url = db.Column(db.String(500), nullable=True)
    image_url = db.Column(db.String(500), nullable=True)
    difficulty = db.Column(db.String(20), default='Medium')  # Easy, Medium, Hard
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'module': self.module,
            'question_type': self.question_type,
            'content': self.content,
            'audio_url': self.audio_url,
            'image_url': self.image_url,
            'difficulty': self.difficulty,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class VocabularyItem(db.Model):
    """Model for vocabulary book items"""
    __tablename__ = 'vocabulary'
    
    id = db.Column(db.Integer, primary_key=True)
    word = db.Column(db.String(100), nullable=False, unique=True)
    definition = db.Column(db.Text, nullable=False)
    example = db.Column(db.Text, nullable=True)
    category = db.Column(db.String(50), nullable=True)
    difficulty = db.Column(db.String(20), default='Medium')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'word': self.word,
            'definition': self.definition,
            'example': self.example,
            'category': self.category,
            'difficulty': self.difficulty
        }


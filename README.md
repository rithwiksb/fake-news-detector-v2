# Fake News Detection System

A complete end-to-end machine learning system to detect fake news articles with 91% accuracy.

## 🎯 Features

- **Machine Learning Model**: Logistic Regression with TF-IDF vectorization (91% accuracy)
- **REST API Backend**: FastAPI with prediction endpoint
- **Modern Frontend**: NextJS with TypeScript and Tailwind CSS
- **Real-time Analysis**: Instant fake news detection
- **Confidence Scores**: See how confident the model is in its predictions

## 📊 Model Performance

- **Accuracy**: 91.48%
- **Precision**: 91% (FAKE), 92% (REAL)
- **Recall**: 92% (FAKE), 91% (REAL)
- **Dataset**: 166,355 news articles

## 🚀 Quick Start

### Prerequisites

- Python 3.8+ with venv support
  ```bash
  # Install if needed (Ubuntu/Debian)
  sudo apt install python3-venv
  ```
- Node.js 18+ and npm
  ```bash
  # Install if needed (Ubuntu/Debian)
  sudo apt install nodejs npm
  ```

### 1. Setup Python Environment

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python dependencies
pip install scikit-learn fastapi[standard] pandas numpy
```

### 2. Train the Model

```bash
python train_model.py
```

This will create:
- `fake_news_model.pkl` (trained model)
- `tfidf_vectorizer.pkl` (text vectorizer)

### 3. Start the Backend

```bash
cd backend
python main.py
```

Backend runs on `http://localhost:8000`

### 4. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## 📁 Project Structure

```
ML_OE/
├── news.csv                    # Dataset
├── train_model.py              # Model training script
├── fake_news_model.pkl         # Trained model
├── tfidf_vectorizer.pkl        # Text vectorizer
├── MODEL_REPORT.md             # Comprehensive training report
├── backend/
│   ├── main.py                 # FastAPI application
│   └── requirements.txt        # Python dependencies
└── frontend/
    ├── app/
    │   ├── page.tsx            # Main page component
    │   ├── layout.tsx          # Layout component
    │   └── globals.css         # Global styles
    ├── package.json            # Node dependencies
    └── tsconfig.json           # TypeScript config
```

## 🔌 API Endpoints

### Health Check
```bash
GET http://localhost:8000/health
```

### Predict
```bash
POST http://localhost:8000/predict
Content-Type: application/json

{
  "title": "Article title here",
  "text": "Full article content here..."
}
```

Response:
```json
{
  "prediction": "FAKE",
  "confidence": 0.8534,
  "is_fake": true
}
```

## 🎨 Frontend Features

- **Clean UI**: Modern, responsive design with Tailwind CSS
- **Dark Mode**: Automatic dark mode support
- **Real-time Results**: Instant prediction display
- **Confidence Visualization**: Progress bar showing prediction confidence
- **Error Handling**: Clear error messages and loading states

## 📖 Usage

1. Open `http://localhost:3000` in your browser
2. Enter a news article title
3. Paste the article content
4. Click "Analyze Article"
5. View the prediction and confidence score

## 🛠️ Technical Stack

### Machine Learning
- **scikit-learn**: Model training and vectorization
- **pandas**: Data manipulation
- **numpy**: Numerical operations

### Backend
- **FastAPI**: Modern Python web framework
- **Uvicorn**: ASGI server
- **Pydantic**: Data validation

### Frontend
- **NextJS 14**: React framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS

## 📈 Model Details

- **Algorithm**: Logistic Regression
- **Vectorization**: TF-IDF (5000 features)
- **Training Data**: 80% split
- **Test Data**: 20% split
- **Preprocessing**: Text cleaning, stop word removal, lowercase conversion

## 🔒 CORS Configuration

The backend is configured to accept requests from `http://localhost:3000`. Modify the CORS settings in `backend/main.py` if needed.

## 📝 Notes

- The model achieves 91% accuracy on the test set
- Always verify important news from multiple sources
- Regular retraining recommended for best performance
- Model files are saved as pickle objects

## 🤝 Contributing

This is a demonstration project. Feel free to enhance:
- Try different ML algorithms (Random Forest, Neural Networks)
- Add more features (source credibility, metadata)
- Improve UI/UX
- Add authentication
- Deploy to cloud

## 📄 License

This project is for educational purposes.

---

**Built with ❤️ using Python, FastAPI, and NextJS**

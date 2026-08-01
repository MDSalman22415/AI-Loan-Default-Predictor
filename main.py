from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd

from schema import LoanFeatures, PredictionResponse

app = FastAPI(
    title="Loan Default Prediction API",
    version="1.0"
)

# 1. Enable CORS (prevents cross-origin issues during testing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Load model
model = joblib.load("model.pkl")

# 3. Mount static directory (serves style.css, script.js, etc.)
app.mount("/static", StaticFiles(directory="static"), name="static")


# 4. Serve index.html at root route
@app.get("/")
def home():
    return FileResponse("static/index.html")


# 5. Prediction API Endpoint
@app.post("/predict", response_model=PredictionResponse)
def predict(data: LoanFeatures):
    # Convert request to dictionary
    input_data = data.model_dump()

    # Convert to DataFrame
    df = pd.DataFrame([input_data])

    # Predict
    prediction = model.predict(df)[0]

    # Convert prediction to readable output
    if prediction == 1:
        result = "Rejected"
    else:
        result = "Approved"

    return PredictionResponse(
        prediction=result
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
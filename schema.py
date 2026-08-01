from pydantic import BaseModel
from enum import Enum


class Marital_status(str, Enum):
    Divorced = "Divorced"
    Unknown = "Unknown"
    Married = "Married"
    Single = "Single"
    Widowed = "Widowed"


class Educations(str, Enum):
    Bachelor = "Bachelor"
    PhD = "PhD"
    Unknown = "Unknown"
    High_School = "High School"
    Master = "Master"


class Employment_type(str, Enum):
    Business = "Business"
    Self_Employed = "Self-Employed"
    Salaried = "Salaried"
    Unemployed = "Unemployed"
    Unknown = "UNKNOWN"


class Existing_Loan(str, Enum):
    Yes = "Yes"
    No = "No"


class Property_type(str, Enum):
    Urban = "Urban"
    Rural = "Rural"
    Semiurban = "Semiurban"


class LoanFeatures(BaseModel):
    Age: int
    Gender: str
    Marital_Status: Marital_status
    Education: Educations
    Employment_Type: Employment_type
    Annual_Income: float
    Monthly_Income: float
    Existing_Loan: Existing_Loan
    Loan_Amount: float
    Loan_Term: int
    Interest_Rate: float
    Credit_Score: int
    Debt_to_Income_Ratio: float
    Property_Area: Property_type
    Previous_Defaults: int
    Bank_Balance: float
    Employment_Length: float


class PredictionResponse(BaseModel):
    prediction: str
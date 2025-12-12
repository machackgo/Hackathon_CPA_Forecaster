# Hackathon_CPA_Forecaster 🏁📊

An end-to-end hackathon project that uses **Machine Learning (Random Forest)** on a real CPA dataset to **estimate CPA completion likelihood**.  
Includes a **Python training/evaluation pipeline** and a **Next.js web app** UI for interacting with the forecaster.

---

## What This Project Does

This project predicts the probability of reaching the “CPA finish line” using candidate/profile features from a real dataset:

- Loads and analyzes the CPA dataset
- Trains a **RandomForestClassifier**
- Evaluates the model and prints key metrics
- Provides a simple forecasting workflow through a **Next.js UI**

---

## Tech Stack

- **Python** (data loading, training, evaluation)
- **scikit-learn** (RandomForestClassifier)
- **Pandas / NumPy** (data processing)
- **Next.js (TypeScript + React)** (web app UI)

---

## Repository Structure

Hackathon_CPA_Forecaster/
├─ Hack/
│  ├─ cpa_analysis.py              # ML training + evaluation script (Random Forest)
│  ├─ cpa_dataset_original.csv     # Dataset used for training/testing
│  └─ cpa-forecaster-app/          # Next.js web app (UI)
└─ .gitignore

---

## How to Run (Python ML)

### 1) Create environment & install dependencies
bash
python3 -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install pandas numpy scikit-learn

---

## How to Run (Python ML)

### 1) Create environment & install dependencies
bash
python3 -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install pandas numpy scikit-learn

2) Run training/evaluation
python Hack/cpa_analysis.py

How to Run (Next.js Web App)
1) Go to the app folder
cd Hack/cpa-forecaster-app
2) Install dependencies
npm install
3) Start the dev server
npm run dev

Open:
	•	http://localhost:3000

Future Improvements
	•	Connect the Next.js UI directly to the trained model via a backend API (FastAPI/Flask)
	•	Save the trained model (joblib) and build a clean inference endpoint
	•	Add stronger evaluation (ROC-AUC, calibration, cross-validation)

  Author

Mohammed Mubashir Uddin Faraz
GitHub: https://github.com/machackgo


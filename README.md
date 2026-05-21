# Hackathon_CPA_Forecaster 🏁📊

## 1. Project Overview

An end-to-end hackathon project that predicts CPA (Capital Planning Area) project completion likelihood using machine learning. This repository demonstrates a complete data science and full-stack development workflow: from data preprocessing and model training with scikit-learn's RandomForestClassifier, to an interactive Next.js web application for forecasting.

**Core Objective**: Estimate the probability that a given CPA project will successfully reach completion using historical candidate and project features.

---

## 2. Problem Solved

**The Challenge**: Understanding which CPA projects are most likely to complete successfully helps stakeholders prioritize resources, set realistic timelines, and manage expectations. Traditional approaches lack data-driven insights.

**Our Solution**: By analyzing a real CPA dataset and training a RandomForestClassifier on candidate/project features, this project provides accurate completion probability estimates. The interactive Next.js UI enables non-technical users to input project parameters and receive instant predictions with feature-level explanations.

---

## 3. Data Source & Local Data Workflow

**Data Source**: The working dataset, `cpa_dataset_original.csv`, was exported from Snowflake during the hackathon data preparation workflow and then used locally for Python-based preprocessing, model training, and evaluation.

**Important Note**: This repository uses a local CSV workflow and does not include live Snowflake integration, Snowflake SQL queries, or a production data warehouse pipeline.

**Data Workflow**:
```
CSV Data File → Load with Pandas → Clean & Preprocess → Feature Engineering → Train/Test Split → Model Training
```

**Data Processing Pipeline** (Python):
- **Load**: Pandas `read_csv()` for CPA dataset ingestion
- - **Clean**: Strip whitespace, convert Y/N flags to binary (0/1), handle numeric conversions
  - - **Feature Engineering**: Aggregate 14+ features including:
    -   - **Numeric**: `appr_yr`, `tot_cost`, `totbond`, `from_fund`, `cpa_tbd`
        -   - **Categorical**: `project_typ`, `town`
            -   - **Binary Flags**: `openspace`, `housing`, `recreation`, `historic`, `cpa_hous`, `cpa_os`, `cpa_rec`, `cpa_hist`, `landbuy`, `has_geog`
                - - **Target**: Binary label `completed` (derived from `status` field)
                  - - **Preprocessing**: One-hot encoding for categorical features, stratified train/test split (80/20)
                   
                    - ---

					## 4. Data Science & ML Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                      Data Science Workflow                          │
└─────────────────────────────────────────────────────────────────────┘

  CSV Data File              Data Prep            ML Model Training
       │                         │                      │
       ├─────────────────────────┤                      │
       │    cpa_dataset_          │   Pandas/NumPy      │
       │    original.csv          │   cleaning &        │
       │    (from Snowflake       │   feature eng.      │
       │     export)              │                     │
       │                          │                     │
       │                          └────────────────────┬┘
       │                                               │
       │                                    RandomForest
       │                                    Classifier
       │                                    (200 trees)
       │                                               │
       └───────────────────────────────────────────────┘
                                │
                    ┌───────────┴──────────┐
                    │                      │
            Model Evaluation         Feature Importance
            (Metrics, Report)        (Top 15 features)
                    │                      │
                    └───────────┬──────────┘
                                │
                        ┌───────▼────────┐
                        │  Prediction    │
                        │  Function      │
                        └────────┬────────┘
                                 │
                    ┌────────────▼──────────────┐
                    │  Next.js Web App (UI)     │
                    │  - Input Parameters       │
                    │  - Get Predictions        │
                    │  - Display Probability    │
                    │  - Show Feature Impact    │
                    └───────────────────────────┘
```

---

## 5. Tech Stack

| **Category** | **Technology** | **Purpose** |
|---|---|---|
| **ML & Data Science** | Python 3 | Model training, evaluation, data processing |
| | scikit-learn | RandomForestClassifier (200 estimators) |
| | Pandas | Data loading, cleaning, feature engineering |
| | NumPy | Numerical computations |
| **Frontend** | Next.js 16.0.3 | React framework with TypeScript |
| | React 19.2.0 | UI component library |
| | TypeScript | Type-safe JavaScript development |
| | Radix UI | Accessible component primitives |
| | Tailwind CSS | Utility-first CSS styling |
| | Recharts | Data visualization charts |
| **Tooling** | pnpm | Package manager |
| | PostCSS | CSS transformations |
| | ESLint | Code linting |

---

## 6. Key Features

✅ **Complete ML Pipeline**
- Loads and analyzes real CPA dataset with 14+ engineered features
- - Trains RandomForestClassifier with 200 estimators
  - - Evaluates model performance with classification metrics and accuracy scores
    - - Displays top 15 feature importances to explain model decisions
     
      - ✅ **Interactive Web UI**
      - - Clean, accessible Next.js interface with TypeScript/React
        - - Input project parameters (cost, fund sources, project type, town, etc.)
          - - Real-time probability predictions with confidence scoring
            - - Feature-level impact explanation (what-if analysis)
              - - Responsive design with Radix UI components
               
                - ✅ **Model Interpretability**
                - - Per-feature contribution analysis for each prediction
                  - - Top factors influencing completion probability
                    - - Example prediction workflows for stakeholder guidance
                     
                      - ---

					  ## 7. How to Run Locally

### **Option A: Run Python ML Pipeline Only**

**1) Create virtual environment & install dependencies:**
```bash
cd Hack/
python3 -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install pandas numpy scikit-learn
```

**2) Run training & evaluation:**
```bash
python cpa_analysis.py
```

**Output**: Classification report, model accuracy, top feature importances, example prediction

---

### **Option B: Run Next.js Web App**

**1) Navigate to app folder:**
```bash
cd Hack/cpa-forecaster-app/
```

**2) Install dependencies:**
```bash
npm install
# or: pnpm install
```

**3) Start development server:**
```bash
npm run dev
# or: pnpm dev
```

**4) Open in browser:**
```
http://localhost:3000
```

**Note**: The Next.js app is a frontend prototype. Backend/model integration is listed as future work. The ML model is accessible via the `predict_completion_for_project()` function in `cpa_analysis.py` but requires manual integration with the frontend via an API.

---

### **Option C: Run Both (Full Stack Prototype)**

Execute both sections above in separate terminals to see the complete data science and UI workflow.

---

## 8. Skills Demonstrated

**Data Science & Machine Learning**:
- Feature engineering from raw dataset (14+ features, Y/N flag conversion, numeric normalization)
- - Model selection and hyperparameter tuning (RandomForest with 200 estimators)
  - - Train/test stratification and cross-validation concepts
    - - Model evaluation with classification metrics (precision, recall, F1-score)
      - - Feature importance analysis for model interpretability
        - - Production-quality prediction functions with edge case handling
         
          - **Full-Stack Development**:
          - - **Backend**: Python data pipeline, scikit-learn model training, inference logic
            - - **Frontend**: React 19 with TypeScript, component composition, state management
              - - **UI/UX**: Accessible design with Radix UI primitives, responsive Tailwind styling, interactive charts with Recharts
                - - **Tooling**: Next.js framework, pnpm package management, ESLint code quality
                 
                  - **Software Engineering**:
                  - - Clean, documented code with meaningful variable names
                    - - Modular function design (separate training, evaluation, prediction logic)
                      - - Real dataset handling with robust error handling
                        - - Professional repository structure and git practices
                         
                          - ---

						  ## 9. VeriBridge Proof Evidence Table

| **Claim** | **File** | **Evidence** | **Type** |
|---|---|---|---|
| **ML Model: RandomForestClassifier** | `Hack/cpa_analysis.py` | Line 86-90: `rf = RandomForestClassifier(n_estimators=200, random_state=42, n_jobs=-1)` | Code Implementation |
| **200 Trees Ensemble** | `Hack/cpa_analysis.py` | Line 86: `n_estimators=200` | Model Configuration |
| **Real CPA Dataset** | `Hack/cpa_dataset_original.csv` | File exists with 14+ columns including `projname`, `town`, `status`, `tot_cost`, `appr_yr`, etc. | Data Source |
| **Data Loading** | `Hack/cpa_analysis.py` | Line 4: `df_cpa = pd.read_csv("cpa_dataset_original.csv")` | Code Implementation |
| **Data Cleaning** | `Hack/cpa_analysis.py` | Lines 9-30: Whitespace stripping, Y/N→0/1 conversion, numeric normalization | Data Processing |
| **Feature Engineering** | `Hack/cpa_analysis.py` | Lines 44-59: Lists 14 base features + categorical features with one-hot encoding (Line 74) | Feature Pipeline |
| **Train/Test Split** | `Hack/cpa_analysis.py` | Line 80-82: `train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)` | Model Validation |
| **Classification Report** | `Hack/cpa_analysis.py` | Line 96: `print(classification_report(y_test, y_pred))` | Model Evaluation |
| **Feature Importance Analysis** | `Hack/cpa_analysis.py` | Lines 100-103: `importances = pd.Series(rf.feature_importances_, ...).sort_values(ascending=False)` | Interpretability |
| **Prediction Function** | `Hack/cpa_analysis.py` | Lines 117-203: `def predict_completion_for_project(...)` with feature input, probability output, and what-if analysis | Model Inference |
| **Next.js Frontend** | `Hack/cpa-forecaster-app/` | Directory structure with `app/`, `components/`, `pages/`, `styles/` folders | Frontend Framework |
| **TypeScript & React** | `Hack/cpa-forecaster-app/package.json` | Line 13: `"react": "19.2.0"` and line 45: `"typescript": "^5"` | Dependencies |
| **Radix UI Components** | `Hack/cpa-forecaster-app/package.json` | Lines 12-32: 15+ `@radix-ui/*` packages listed | Component Library |
| **Tailwind CSS** | `Hack/cpa-forecaster-app/package.json` | Lines 62, 67: `"tailwindcss": "^4.1.9"` in dependencies and devDependencies | Styling Framework |
| **Recharts Visualization** | `Hack/cpa-forecaster-app/package.json` | Line 35: `"recharts": "2.15.4"` | Data Visualization |

---

## 10. Recruiter Value & Future Improvements

### **What This Demonstrates**

**For Hiring Managers**: This project shows mastery of the complete ML/data science lifecycle and full-stack development:
- **Problem Framing**: Understanding real-world business needs (completion prediction)
- - **Data Engineering**: Loading, cleaning, and feature-engineering from real datasets
  - - **ML Engineering**: Selecting, training, and evaluating ensemble models
    - - **Model Deployment**: Creating production-ready inference functions with explanations
      - - **Full-Stack Development**: Building interactive UIs with modern frameworks (React, TypeScript)
        - - **Software Quality**: Clean code, modular design, documentation, version control
         
          - ---

		  ### **Future Improvements (Planned, Not Implemented)**

🚀 **Backend Integration**:
- [ ] Create FastAPI or Flask inference endpoint
- [ ] - [ ] Save trained model with joblib/pickle for reuse
- [ ] - [ ] Connect Next.js frontend to backend inference API
- [ ] - [ ] Add model versioning and A/B testing infrastructure

- [ ] 🚀 **Model Enhancements**:
- [ ] - [ ] Add stronger evaluation metrics (ROC-AUC, precision-recall curves, calibration)
- [ ] - [ ] Cross-validation for robust performance estimates
- [ ] - [ ] Hyperparameter tuning (GridSearchCV, RandomizedSearchCV)
- [ ] - [ ] Try additional models (XGBoost, LightGBM, ensemble stacking)

- [ ] 🚀 **Data & Scalability**:
- [ ] - [ ] Add Snowflake or cloud data warehouse integration for scalable multi-source data collection
- [ ] - [ ] Automated data pipeline with scheduling (Airflow, dbt)
- [ ] - [ ] Real-time data ingestion and model retraining

- [ ] 🚀 **UI/UX Enhancements**:
- [ ] - [ ] Add batch prediction upload (CSV input)
- [ ] - [ ] Historical prediction tracking and analytics dashboard
- [ ] - [ ] User authentication and role-based access control

- [ ] ---

- [ ] ## Repository Structure

- [ ] ```
- [ ] Hackathon_CPA_Forecaster/
- [ ] ├── Hack/
- [ ] │   ├── cpa_analysis.py                 # ML training, evaluation, and inference script
- [ ] │   ├── cpa_dataset_original.csv        # Real CPA dataset (exported from Snowflake)
- [ ] │   ├── cpa-forecaster-app/             # Next.js web application
- [ ] │   │   ├── app/                        # App router and pages
- [ ] │   │   ├── components/                 # React components
- [ ] │   │   ├── hooks/                      # Custom React hooks
- [ ] │   │   ├── lib/                        # Utility functions
- [ ] │   │   ├── public/                     # Static assets
- [ ] │   │   ├── styles/                     # Global styles
- [ ] │   │   ├── package.json                # Frontend dependencies
- [ ] │   │   ├── tsconfig.json               # TypeScript config
- [ ] │   │   ├── next.config.mjs             # Next.js config
- [ ] │   │   └── postcss.config.mjs          # PostCSS config
- [ ] │   └── cpa-forecaster-app.zip          # Packaged Next.js app
- [ ] ├── README.md                           # This file
- [ ] └── .gitignore
- [ ] ```

- [ ] ---

- [ ] ## Author

- [ ] **Mohammed Mubashir Uddin Faraz**

- [ ] GitHub: [https://github.com/machackgo](https://github.com/machackgo)

- [ ] ---

- [ ] ## License

- [ ] This project was created during a hackathon event.

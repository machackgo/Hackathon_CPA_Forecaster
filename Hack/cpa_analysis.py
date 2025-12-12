import pandas as pd

# 1. Load original CPA dataset
df_cpa = pd.read_csv("cpa_dataset_original.csv")  # make sure this file is in the same folder

print("Shape:", df_cpa.shape)
print(df_cpa.head())

# strip spaces
for col in df_cpa.select_dtypes(include="object").columns:
    df_cpa[col] = df_cpa[col].str.strip()

# numeric clean
num_cols = ["appr_yr", "tot_cost", "totbond", "from_fund", "cpa_tbd"]
for c in num_cols:
    if c in df_cpa.columns:
        df_cpa[c] = df_cpa[c].astype(str).str.replace(",", "", regex=False)
        df_cpa[c] = pd.to_numeric(df_cpa[c], errors="coerce")

# Y/N → 0/1
flag_cols = ["openspace", "housing", "recreation", "historic",
             "has_geog", "cpa_hous", "cpa_os", "cpa_rec", "cpa_hist", "landbuy"]
for c in flag_cols:
    if c in df_cpa.columns:
        df_cpa[c] = df_cpa[c].map({"Y": 1, "N": 0}).fillna(0).astype(int)

# target: completed
df_cpa["completed"] = df_cpa["status"].str.contains(
    "complete", case=False, na=False
).astype(int)

print(df_cpa[["projname", "town", "status", "completed"]].head())

print("\n=== Starting ML section ===")

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import numpy as np

# ------- Feature setup -------

# numeric + flag features
base_features = [
    "appr_yr",
    "tot_cost",
    "totbond",
    "from_fund",
    "cpa_tbd",
    "openspace",
    "housing",
    "recreation",
    "historic",
    "cpa_hous",
    "cpa_os",
    "cpa_rec",
    "cpa_hist",
    "landbuy",
]

# keep only columns that actually exist
base_features = [c for c in base_features if c in df_cpa.columns]

# categorical features (will be one-hot encoded)
cat_features = [c for c in ["project_typ", "town"] if c in df_cpa.columns]

# target
y = df_cpa["completed"]

# build X
X = df_cpa[base_features + cat_features].copy()

# one-hot encode categoricals
X = pd.get_dummies(X, columns=cat_features, drop_first=True)

print("Feature matrix shape:", X.shape)

# ------- Train / test split -------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# ------- Train model -------

rf = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
    n_jobs=-1
)
rf.fit(X_train, y_train)

y_pred = rf.predict(X_test)

print("\n=== Classification report ===")
print(classification_report(y_test, y_pred))

# ------- Feature importance -------

importances = pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False)

print("\nTop 15 important features:")
print(importances.head(15))

from sklearn.metrics import accuracy_score

# Nicely formatted summary for hackathon notes
accuracy = accuracy_score(y_test, y_pred)
print(f"\nOverall accuracy: {accuracy:.2%}")

top5 = importances.head(5)
print("\nTop 5 most important features:")
for name, val in top5.items():
    print(f"  - {name}: {val:.3f}")


def predict_completion_for_project(
    appr_yr,
    tot_cost,
    totbond=0,
    from_fund=0,
    cpa_tbd=0,
    openspace=0,
    housing=0,
    recreation=0,
    historic=0,
    cpa_hous=0,
    cpa_os=0,
    cpa_rec=0,
    cpa_hist=0,
    landbuy=0,
    project_typ="Recreation",
    town="Worcester",
):
    """
    Returns probability that the project will be completed.
    """

    # start with a zero row with same columns as X
    row = pd.DataFrame(0, index=[0], columns=X.columns)

    # fill numeric/flag features if they exist
    values = {
        "appr_yr": appr_yr,
        "tot_cost": tot_cost,
        "totbond": totbond,
        "from_fund": from_fund,
        "cpa_tbd": cpa_tbd,
        "openspace": openspace,
        "housing": housing,
        "recreation": recreation,
        "historic": historic,
        "cpa_hous": cpa_hous,
        "cpa_os": cpa_os,
        "cpa_rec": cpa_rec,
        "cpa_hist": cpa_hist,
        "landbuy": landbuy,
    }
    for col, val in values.items():
        if col in row.columns:
            row.at[0, col] = val

    # one-hot columns for project type and town
    pt_col = f"project_typ_{project_typ}"
    if pt_col in row.columns:
        row.at[0, pt_col] = 1

    town_col = f"town_{town}"
    if town_col in row.columns:
        row.at[0, town_col] = 1

    # prediction
    proba = rf.predict_proba(row)[0, 1]
    print(f"Probability of COMPLETION: {proba:.2%}")
    if proba >= 0.5:
        print("Model verdict: ✅ likely to reach 'Project complete'")
    else:
        print("Model verdict: ⚠️ higher risk of not completing")

    # --- Simple per-feature explanation on main base features ---
    contributions = {}
    # base_features is defined above in the script; we only use those for explanations
    for col in base_features:
        if col in row.columns:
            orig = row.at[0, col]
            # skip if feature is zero or missing
            if orig == 0 or pd.isna(orig):
                continue
            # set feature to 0 and see how probability changes
            row.at[0, col] = 0
            proba_without = rf.predict_proba(row)[0, 1]
            contributions[col] = proba - proba_without
            # restore original value
            row.at[0, col] = orig

    if contributions:
        print("\nTop factors for this prediction (what-if analysis):")
        # sort by absolute impact and show top 3
        for col, delta in sorted(contributions.items(), key=lambda x: abs(x[1]), reverse=True)[:3]:
            direction = "increases" if delta > 0 else "decreases"
            print(f"  - {col}: {direction} completion chance by {abs(delta):.2%} for this project")

    return proba


print("\n=== Example prediction ===")
predict_completion_for_project(
    appr_yr=2025,
    tot_cost=500000,
    openspace=0,
    housing=0,
    recreation=1,   # recreation project
    historic=0,
    project_typ="Recreation",
    town="Worcester"
)


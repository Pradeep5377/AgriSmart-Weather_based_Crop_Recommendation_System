# backend/utils/train_model.py
import os
import joblib
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from xgboost import XGBClassifier

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CSV_PATH = os.path.join(ROOT, "crop_data.csv")
MODEL_DIR = os.path.join(ROOT, "model")
MODEL_PATH = os.path.join(MODEL_DIR, "crop_model.pkl")

# canonical feature names
FEATURE_NAMES = ["n", "p", "k", "ph", "temp", "humidity", "rainfall"]

def _normalize_columns(df: pd.DataFrame):
    df = df.copy()
    df.columns = [c.strip().lower() for c in df.columns]
    return df

def load_dataset():
    if os.path.exists(CSV_PATH):
        df = pd.read_csv(CSV_PATH)
        df = _normalize_columns(df)

        label_col = None
        for cand in ("label", "crop", "target"):
            if cand in df.columns:
                label_col = cand
                break
        if label_col is None:
            raise ValueError("CSV missing label column. Expected one of: label, crop, target")

        if "temperature" in df.columns and "temp" not in df.columns:
            df["temp"] = df["temperature"]
        if "humid" in df.columns and "humidity" not in df.columns:
            df["humidity"] = df["humid"]

        for col in ["n", "p", "k"]:
            if col not in df.columns:
                raise ValueError(f"CSV must contain column '{col}'")

        if "ph" not in df.columns:
            df["ph"] = 6.5
        if "temp" not in df.columns:
            df["temp"] = 25.0
        if "humidity" not in df.columns:
            df["humidity"] = 50.0
        if "rainfall" not in df.columns:
            df["rainfall"] = 0.0

        df_model = df[["n","p","k","ph","temp","humidity","rainfall", label_col]].dropna()
        df_model.columns = FEATURE_NAMES + ["label"]
        return df_model

    # fallback if no CSV
    data = [
        [90,40,40,6.5,28,80,200,"rice"],
        [50,60,40,6.0,22,60,50,"wheat"],
        [30,40,20,6.8,26,55,100,"maize"],
        [20,30,30,6.5,29,70,150,"sugarcane"],
        [60,30,50,6.3,30,65,20,"cotton"],
        [25,40,30,6.7,27,50,80,"groundnut"],
        [40,40,40,7.0,20,40,25,"barley"],
        [35,20,30,6.6,25,55,40,"tomato"],
    ]
    df = pd.DataFrame(data, columns=FEATURE_NAMES + ["label"])
    return df

def train_and_save():
    df = load_dataset()
    X = df[FEATURE_NAMES].values
    y = df["label"].values

    models = {
        "RandomForest": RandomForestClassifier(n_estimators=150, random_state=42),
        "LogisticRegression": LogisticRegression(max_iter=200, random_state=42),
        "NaiveBayes": GaussianNB(),
        "SVM": SVC(kernel="rbf", probability=True, random_state=42),
        "DecisionTree": DecisionTreeClassifier(max_depth=10, random_state=42),
        "XGBoost": XGBClassifier(use_label_encoder=False, eval_metric="mlogloss", random_state=42)
    }

    best_score = 0
    best_model = None
    best_name = ""

    print("\n🔎 Training models and evaluating with cross-validation...\n")
    for name, clf in models.items():
        try:
            scores = cross_val_score(clf, X, y, cv=5)
            mean_acc = scores.mean()
            print(f"{name} Accuracy: {mean_acc:.4f}")
            if mean_acc > best_score:
                best_score = mean_acc
                best_model = clf
                best_name = name
        except Exception as e:
            print(f"⚠️ Skipping {name} due to error: {e}")

    # train best model on full dataset
    best_model.fit(X, y)

    os.makedirs(MODEL_DIR, exist_ok=True)
    joblib.dump({"model": best_model, "feature_names": FEATURE_NAMES}, MODEL_PATH)
    print(f"\n✅ Best model: {best_name} (Accuracy: {best_score:.4f})")
    print("💾 Saved model to:", MODEL_PATH)

    return {"model": best_model, "feature_names": FEATURE_NAMES}

def load_model():
    if not os.path.exists(MODEL_PATH):
        print("No trained model found — training now...")
        return train_and_save()
    artifact = joblib.load(MODEL_PATH)
    return artifact

if __name__ == "__main__":
    train_and_save()

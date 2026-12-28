import pickle
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline

df = pd.read_csv("kaggle_diabetes.csv").drop_duplicates()
zero_means_missing = ["Glucose", "BloodPressure", "SkinThickness", "Insulin", "BMI"]
df[zero_means_missing] = df[zero_means_missing].replace(0, np.nan)
X, y = df.drop(columns="Outcome").to_numpy(), df["Outcome"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)

model = make_pipeline(SimpleImputer(strategy="median"),
                      RandomForestClassifier(n_estimators=100, random_state=0))
model.fit(X_train, y_train)
print(f"Test accuracy: {model.score(X_test, y_test):.1%}")
with open("diabetes-prediction-rfc-model.pkl", "wb") as f:
    pickle.dump(model, f)


from flask import Flask, render_template, request, jsonify
import os
import pickle
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.metrics import (accuracy_score, precision_score, recall_score,
                             f1_score, roc_auc_score, confusion_matrix)
import numpy as np
filename = 'diabetes-prediction-rfc-model.pkl'
classifier = pickle.load(open(filename, 'rb'))

# public/ is served by Vercel's CDN online and by Flask locally
app = Flask(__name__, static_folder='public', static_url_path='')

def evaluate():
    here = os.path.dirname(os.path.abspath(__file__))
    df = pd.read_csv(os.path.join(here, 'kaggle_diabetes.csv'))
    rows = len(df)
    df = df.drop_duplicates()
    cols = ['Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI']
    df[cols] = df[cols].replace(0, np.nan)
    X, y = df.drop(columns='Outcome').to_numpy(), df['Outcome']
    X_train, X_test, _, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
    pred = classifier.predict(X_test)
    score = classifier.predict_proba(X_test)[:, 1]
    return dict(
        rows=rows, unique=len(df), train=len(X_train), test=len(X_test),
        metrics=dict(acc=accuracy_score(y_test, pred), prec=precision_score(y_test, pred),
                     rec=recall_score(y_test, pred), f1=f1_score(y_test, pred),
                     auc=roc_auc_score(y_test, score)),
        cm=confusion_matrix(y_test, pred).tolist(), pts=[[int(a), round(float(p), 3)] for a, p in zip(y_test, score)],
        imp=classifier[-1].feature_importances_.tolist())


EVAL = evaluate()

# name, label, min, max, step, example
FIELDS = [
    ('pregnancies', 'Pregnancies', 0, 20, 1, 2),
    ('glucose', 'Glucose (mg/dL)', 40, 400, 1, 120),
    ('bloodpressure', 'Diastolic pressure (mmHg)', 30, 180, 1, 70),
    ('skinthickness', 'Skin thickness (mm)', 5, 100, 1, 20),
    ('insulin', 'Insulin (µU/mL)', 10, 900, 1, 80),
    ('bmi', 'BMI (kg/m²)', 10, 80, 0.1, 25),
    ('dpf', 'Diabetes pedigree score', 0, 3, 0.001, 0.5),
    ('age', 'Age (years)', 18, 120, 1, 30),
]

@app.route('/')
def home():
	return render_template('index.html', fields=FIELDS, ev=EVAL)

@app.route('/predict', methods=['POST'])
def predict():
    if request.method == 'POST':
        try:
            values = [float(request.form[f[0]]) for f in FIELDS]
        except ValueError:
            return jsonify(error='number'), 400
        if not all(f[2] <= v <= f[3] for f, v in zip(FIELDS, values)):
            return jsonify(error='range'), 400
        risk = round(classifier.predict_proba(np.array([values]))[0][1] * 100)

        return jsonify(risk=risk)

if __name__ == '__main__':
	app.run(debug=False)
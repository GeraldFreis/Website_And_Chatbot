from flask import Flask, request, jsonify
import pickle
import tensorflow as tf
import json
import numpy as np
from statistics import mode

app = Flask(__name__)

# Load model & TF-IDF once
model = tf.keras.models.load_model("./reddit_Sentiment_Model.h5", compile=False)
with open("tfidf_vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)

CLASS_NAMES = {0: "negative", 1: "neutral", 2: "positive"}

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    comments = data.get("passed_comments", [])
    if not comments:
        return jsonify({"error": "No comments"}), 400

    test_x = vectorizer.transform(comments).toarray()
    preds = model.predict(test_x, verbose=0)
    pred_labels = np.argmax(preds, axis=1)
    pred_probs = np.max(preds, axis=1)
    negatives = len(np.where(pred_labels == 0))
    positives = len(np.where(pred_labels == 2))
    controversy = (negatives * positives) / (negatives + positives)
    result = {
        "mean": float(pred_labels.mean()),
        "median": float(np.median(pred_labels)),
        "modal_label": int(mode(pred_labels)),
        "sentiment_values": pred_labels.tolist(),
        "controversy": controversy
    }
    return jsonify(result)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
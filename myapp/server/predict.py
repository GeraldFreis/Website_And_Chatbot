import sys
import json
import pickle
import numpy as np
import os
import logging
import tensorflow as tf

tf.get_logger().setLevel(logging.ERROR)

os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'  # suppress TF info/warnings

from scipy.stats import mode
from statistics import median

if(sys.argv[1]):

    # Load trained model
    model = tf.keras.models.load_model("./reddit_Sentiment_Model.h5", compile=False)

    # Load saved TF-IDF vectorizer
    with open("tfidf_vectorizer.pkl", "rb") as f:
        vectorizer = pickle.load(f)

    # CLASS mapping
    CLASS_NAMES = {0: "negative", 1: "neutral", 2: "positive"}

    # Read text(s) from command line (JSON-encoded list)
    text_json = sys.argv[1]
    texts = json.loads(text_json)  # e.g., ["comment1", "comment2", ...]

    # Transform text
    test_x = vectorizer.transform(texts)
    test_x_dense = test_x.toarray()

    # Predict
    preds = model.predict(test_x_dense, verbose=0)
    pred_labels = np.argmax(preds, axis=1)  # numeric labels
    pred_probs = np.max(preds, axis=1)      # max probability per text

    # Compute statistics
    avg_label = float(pred_labels.mean())
    median_label = float(median(pred_labels))

    # Modal sentiment (SciPy 1.11+ safe)
    modal_label = int(mode(pred_labels, keepdims=True).mode[0])
    modal_sentiment = CLASS_NAMES[modal_label]

    # Prepare JSON output
    result = {
        "avg_label": avg_label,
        "modal_label": modal_label,
        "modal_sentiment": modal_sentiment,
        "median_label" : median_label,
        "sentiment_values": pred_labels.tolist()
    }

    print(json.dumps(result))
else:
    print("[]")
from flask import Flask, render_template, request, jsonify
import requests
import os

app = Flask(__name__)

# Hide your API key with environment variable in production
API_KEY = os.getenv("NEWS_API_KEY", "6d2d5c680a3a4fb591ab399938f312e2")
BASE_URL = "https://newsapi.org/v2"

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/news")
def get_news():
    category = request.args.get("category", "cooking")
    query = request.args.get("q", "")

    if query:
        url = f"{BASE_URL}/everything?q={query}&language=en&sortBy=publishedAt&apiKey={API_KEY}"
    else:
        if category == "cooking":
            url = f"{BASE_URL}/everything?q=cooking&language=en&sortBy=publishedAt&apiKey={API_KEY}"
        else:
            url = f"{BASE_URL}/everything?q={category}+cooking&language=en&sortBy=publishedAt&apiKey={API_KEY}"

    try:
        response = requests.get(url)
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.RequestException as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)

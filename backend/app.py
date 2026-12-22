from flask import Flask, jsonify
from flask_cors import CORS
from generators.user_generator import generate_user

app = Flask(__name__)
CORS(app)
app.json.sort_keys = False


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to Random User API",
        "version": "1.0",
        "status": "active"
    })


@app.route("/api/users/random", methods=["GET"])
def random_user():

    user = generate_user()

    return jsonify(user)


if __name__ == "__main__":
    app.run(debug=True)
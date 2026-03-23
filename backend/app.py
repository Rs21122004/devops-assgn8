from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/student-details", methods=["GET"])
def student_details():
    return jsonify({
        "name": "Rishi Sharma",
        "roll_number": "2023BCD0023",
        "register_number": "2023BCD0023"
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)

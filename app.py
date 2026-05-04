# Ready4Germany - CS50x Final Project 2026
# Developed by Maria Luisa Beltrão Baraglio
# AI Assistance: Claude (Anthropic) was used as a coding assistant
# to help debug errors, suggest improvements, and explain concepts.
# All code was written and reviewed by me.
from flask import Flask, render_template

app = Flask(__name__)

cities = {
    "Munich": {
        "rent": 1200,
        "food": 300,
        "transport": 57,
        "utilities": 150,
        "entertainment": 200,
        "total": 1907
    },
    "Berlin": {
        "rent": 900,
        "food": 270,
        "transport": 86,
        "utilities": 120,
        "entertainment": 180,
        "total": 1556
    },
    "Hamburg": {
        "rent": 1000,
        "food": 280,
        "transport": 83,
        "utilities": 130,
        "entertainment": 190,
        "total": 1683
    },
    "Frankfurt": {
        "rent": 1100,
        "food": 290,
        "transport": 83,
        "utilities": 140,
        "entertainment": 195,
        "total": 1808
    }
}

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/cost")
def cost():
    return render_template("cost.html", cities=cities)

@app.route("/converter")
def converter():
    return render_template("converter.html")

@app.route("/budget")
def budget():
    return render_template("budget.html", cities=cities)

@app.route("/universities")
def universities():
    return render_template("universities.html")

@app.route("/housing")
def housing():
    return render_template("housing.html")

if __name__ == "__main__":
    app.run(debug=True)

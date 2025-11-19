from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy user data
users = [
    {"username": "yuva", "password": "1234"},
    {"username": "admin", "password": "admin123"}
]

# Store events in memory (for now)
events = []

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Event Planner API running!"})

# ✅ LOGIN
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    for user in users:
        if user["username"] == username and user["password"] == password:
            return jsonify({"message": "Login successful!"}), 200

    return jsonify({"message": "Invalid username or password"}), 401

# ✅ EVENTS (Add / Get / Delete / Update)
@app.route('/api/events', methods=['GET', 'POST'])
def handle_events():
    if request.method == 'POST':
        data = request.get_json()
        new_event = {
            "id": len(events) + 1,
            "title": data['title'],
            "date": data['date'],
            "description": data['description']
        }
        events.append(new_event)
        return jsonify(new_event), 201
    return jsonify(events)

@app.route('/api/events/<int:event_id>', methods=['PUT', 'DELETE'])
def modify_event(event_id):
    for event in events:
        if event['id'] == event_id:
            if request.method == 'PUT':
                data = request.get_json()
                event.update(data)
                return jsonify(event)
            elif request.method == 'DELETE':
                events.remove(event)
                return jsonify({"message": "Event deleted"})
    return jsonify({"message": "Event not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)

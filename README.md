# Chat Application

A simple full-stack chat app built with Django and React. Messages are stored in memory on the server side and the frontend polls for new messages every few seconds.

## Prerequisites

Make sure you have the following installed on your machine before starting:

- Python 3.10 or higher
- Node.js 18 or higher
- npm (comes with Node.js)
- pip (comes with Python)

## Setup

### 1. Backend

Open a terminal and navigate to the project root folder:

```
cd chatbox
```

Install the Python dependencies:

```
pip install -r requirements.txt
```

This installs Django and django-cors-headers.

### 2. Frontend

Open a second terminal and go to the frontend folder:

```
cd chatbox/frontend
```

Install the JavaScript dependencies:

```
npm install
```

This pulls in React, Vite, Bootstrap, and related packages.

## Running the Application

You need two terminals running at the same time — one for the backend and one for the frontend.

### Start the backend

From the project root (`chatbox/`):

```
python manage.py runserver
```

The Django server will start on `http://127.0.0.1:8000/`.

### Start the frontend

From the `frontend/` folder:

```
npm run dev
```

The React dev server will start on `http://localhost:5173/`.

## Using the App

Open `http://localhost:5173` in your browser. Enter a name and a message, then click Send. The message will show up in the chat area.

You can open the same URL in another browser tab to simulate a second user. Messages from one tab will appear in the other within a few seconds because the frontend fetches new messages from the backend every 3 seconds.

## Notes

- Messages are stored in a Python list on the server. If you restart the Django server, all messages will be cleared.
- The frontend and backend run on different ports, so CORS is enabled in Django to allow cross-origin requests.
- There is no database involved. This is intentional to keep the project simple.
- There is no login or authentication. The username is just a text field.

## Project Structure

```
chatbox/
├── manage.py
├── requirements.txt
├── chatbox/            # Django project settings and root URL config
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── chatapp/            # Django app with the chat API
│   ├── views.py        # GET and POST handlers for /api/messages/
│   └── urls.py
└── frontend/           # React application
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js      # Functions to call the backend API
        ├── index.css
        └── components/
            ├── ChatBox.jsx
            ├── MessageList.jsx
            └── MessageInput.jsx
```

## API Endpoints

**GET /api/messages/**
Returns all stored messages as JSON.

**POST /api/messages/**
Accepts a JSON body with `username` and `message` fields. Adds a timestamp and stores it on the server.

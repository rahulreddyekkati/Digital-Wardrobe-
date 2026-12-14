# Digital Wardrobe

A web app for keeping your clothes organized in one place. Upload clothing photos, browse your wardrobe, and get outfit suggestions. Built as my MS Computer Science final project at Texas A&M University-Corpus Christi.

## Features

- Account registration and login with JWT tokens and argon2 password hashing
- Upload clothing items with images, categories and colors
- Items are stored with a status (processing, ready, failed) and an embedding vector for similarity matching
- React UI with a wardrobe view, an add-item form and an outfit suggestions page

## Tech stack

- **Backend:** Python, Django REST Framework (apps: `authx`, `wardrobe`, `common`, `shared`)
- **Database:** MongoDB through MongoEngine
- **Frontend:** React and Vite (`wardrobe-ui`), plus a lightweight static page (`frontend`)
- **Auth and security:** PyJWT, argon2
- **Images:** Pillow

## Run it locally

You need Python 3.10+, Node.js 18+ and a running MongoDB instance.

```bash
git clone https://github.com/rahulreddyekkati/Digital-Wardrobe-.git
cd Digital-Wardrobe-
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

Create a `.env` file in the project root with `MONGODB_URI` (required), `MONGODB_DB_NAME` (optional, defaults to `wardrobe_dev`) and `SECRET_KEY`.

For the React UI:

```bash
cd wardrobe-ui
npm install
npm run dev
```

## Project status

Auth, item upload and the wardrobe UI are built. The outfit suggestions page is in the UI, but the matching endpoint on the backend is still a work in progress.

## Author

Rahul Reddy Ekkati · [LinkedIn](https://www.linkedin.com/in/rahul-reddy-ekkati-7a72a438b/)

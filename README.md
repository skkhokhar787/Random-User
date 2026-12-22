# Random User API

A lightweight REST API built with Python and Flask that generates
realistic fictional user profiles using locally maintained datasets.

The API generates fresh random user data on every request without
relying on Faker, external APIs, or a database.

## Features

- Random user generation
- Gender-based name selection
- Consistent country and city combinations
- Locally maintained datasets
- JSON API responses
- Modular project architecture
- No external API dependencies
- No database required

## Tech Stack

- Python
- Flask
- Python Random Module
- REST API
- JSON

## Project Structure

```text
random-user-api/
├── datasets/
│   ├── __init__.py
│   ├── names.py
│   └── locations.py
├── generators/
│   ├── __init__.py
│   └── user_generator.py
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/skkhokhar787/random-user-api.git
cd random-user-api
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the virtual environment

Windows:

```bash
.\venv\Scripts\activate
```

Linux/macOS:

```bash
source venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
python app.py
```

The API will be available at:

http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| GET | `/api/users/random` | Generate a random user |

## Example Request

```http
GET /api/users/random
```

## Example Response

```json
{
    "gender": "male",
    "first_name": "James",
    "last_name": "Wilson",
    "full_name": "James Wilson",
    "age": 25,
    "country": "Canada",
    "city": "Toronto"
}
```

## How It Works

1. The client sends a request to the Flask API.
2. The API calls the user generation engine.
3. The engine randomly selects data from local datasets.
4. The generated profile is returned as a JSON response.

Each request generates a fresh fictional user profile.

## Use Cases

- Frontend development
- Software testing
- Mock API responses
- UI prototyping
- Sample data generation
- Learning REST API development

## Future Improvements

- Larger datasets
- Advanced filtering
- Bulk user generation
- API documentation with Swagger
- Automated testing
- Docker support
- API rate limiting

## Disclaimer

All generated user profiles are fictional and intended for
development, educational, and testing purposes.

## Author

**Sameer Masih**

- GitHub: https://github.com/skkhokhar787
- Portfolio: https://sameermasih.com
- Email: skkhokhar787@gmail.com

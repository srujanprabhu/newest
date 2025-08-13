# Modern Flask Website

A modern, responsive web application built with Flask and Bootstrap, featuring a dark theme and professional design.

## Features

- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Dark Theme**: Professional dark mode interface
- **Contact System**: Contact form with database storage
- **Modern UI**: Clean, professional design with smooth animations
- **Database Integration**: SQLAlchemy for data management

## Pages

- **Homepage**: Hero section with company overview and features
- **About**: Company story, values, and expertise showcase
- **Contact**: Contact form with validation and database storage

## Tech Stack

### Backend
- **Flask**: Python web framework
- **SQLAlchemy**: Database ORM
- **SQLite**: Default database (PostgreSQL ready)
- **Gunicorn**: Production WSGI server

### Frontend
- **Bootstrap 5**: UI framework with Replit dark theme
- **Font Awesome**: Icon library
- **Vanilla JavaScript**: Form validation and interactions
- **Custom CSS**: Enhanced styling and animations

## Quick Start

1. The application is already configured and ready to run
2. Click the "Run" button or start the "Start application" workflow
3. The website will be available at the provided URL

## Project Structure

```
├── static/
│   ├── css/style.css      # Custom styling
│   └── js/main.js         # JavaScript functionality
├── templates/
│   ├── base.html          # Base template
│   ├── index.html         # Homepage
│   ├── about.html         # About page
│   └── contact.html       # Contact page
├── app.py                 # Main Flask application
├── models.py              # Database models
├── main.py                # Application entry point
└── README.md              # This file
```

## Database

The application uses SQLite by default with automatic table creation. Contact form submissions are stored in the `ContactMessage` model with fields for:

- Name
- Email
- Subject
- Message
- Timestamp

## Environment Variables

- `SESSION_SECRET`: Flask session secret key
- `DATABASE_URL`: Database connection URL (optional, defaults to SQLite)

## Contact Form

The contact page includes:
- Client-side validation
- Server-side validation
- AJAX form submission
- Success/error messaging
- Database storage of submissions

## Deployment

The application is configured for deployment on Replit with:
- Gunicorn WSGI server
- ProxyFix middleware for proper URL generation
- Environment variable configuration
- Database connection pooling

## Contributing

1. Make changes to the codebase
2. Test locally using the Run button
3. Deploy using Replit's deployment features

---

Built with ❤️ using Flask and Bootstrap
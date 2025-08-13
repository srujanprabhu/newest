# Overview

This is a modern Flask web application that serves as a company website with a contact form system. The application features a clean, responsive design using Bootstrap with a dark theme, and includes three main pages: Home, About, and Contact. The contact page includes a form for collecting user inquiries, which are stored in a database for later review. The application is designed to be deployment-ready with proper configuration management and database handling. Includes comprehensive documentation in README.md.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Web Framework
- **Flask**: Chosen as the primary web framework for its simplicity and flexibility
- **SQLAlchemy with Flask-SQLAlchemy**: Provides ORM capabilities for database operations
- **Jinja2 templating**: Built into Flask for server-side rendering

## Frontend Architecture
- **Bootstrap 5**: Used for responsive UI components and grid system with a custom dark theme from Replit
- **Font Awesome**: Provides iconography throughout the application
- **Custom CSS**: Enhances Bootstrap with custom styling including hover effects and animations
- **Vanilla JavaScript**: Handles form validation, smooth scrolling, and interactive features

## Database Design
- **SQLite as default**: Configured for development with environment variable override support
- **ContactMessage model**: Stores contact form submissions with fields for name, email, subject, message, and timestamp
- **Database pooling**: Configured with connection recycling and pre-ping for reliability

## Application Structure
- **Modular design**: Separated models, templates, and static assets
- **Template inheritance**: Base template with consistent navigation and styling
- **Route organization**: Clean URL structure with proper HTTP method handling

## Configuration Management
- **Environment variables**: Used for sensitive configuration like database URLs and session secrets
- **Development defaults**: Fallback values for local development
- **ProxyFix middleware**: Configured for proper deployment behind reverse proxies

# External Dependencies

## CDN Resources
- **Bootstrap CSS**: Replit-themed dark Bootstrap 5 from cdn.replit.com
- **Font Awesome**: Icon library from cdnjs.cloudflare.com

## Python Packages
- **Flask**: Web framework
- **Flask-SQLAlchemy**: Database ORM integration
- **Werkzeug**: WSGI utilities (ProxyFix middleware)

## Database
- **SQLite**: Default database for development
- **PostgreSQL ready**: Architecture supports database URL override for production deployment

## Development Tools
- **Python logging**: Configured for debugging and monitoring
- **DateTime handling**: Built-in Python datetime for timestamp management
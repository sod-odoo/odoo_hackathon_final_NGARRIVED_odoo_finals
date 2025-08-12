from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from flask_mail import Mail
from config import Config

# Initialize extensions
db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()
bcrypt = Bcrypt()
mail = Mail()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Configure JWT settings BEFORE initializing JWT manager
    app.config['JWT_SECRET_KEY'] = app.config.get('JWT_SECRET_KEY') or app.config.get('SECRET_KEY')
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = app.config.get('JWT_ACCESS_TOKEN_EXPIRES')
    app.config['JWT_REFRESH_TOKEN_EXPIRES'] = app.config.get('JWT_REFRESH_TOKEN_EXPIRES')
    app.config['JWT_ALGORITHM'] = app.config.get('JWT_ALGORITHM', 'HS256')
    app.config['JWT_TOKEN_LOCATION'] = app.config.get('JWT_TOKEN_LOCATION', ['headers'])
    app.config['JWT_HEADER_NAME'] = app.config.get('JWT_HEADER_NAME', 'Authorization')
    app.config['JWT_HEADER_TYPE'] = app.config.get('JWT_HEADER_TYPE', 'Bearer')
    
    # Initialize extensions with app
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    mail.init_app(app)
    
    # JWT error handlers
    @jwt.invalid_token_loader
    def invalid_token_callback(error_string):
        return jsonify({
            'error': 'Invalid token',
            'message': 'The token is invalid or expired'
        }), 422
    
    @jwt.unauthorized_loader
    def missing_token_callback(error_string):
        return jsonify({
            'error': 'Missing token',
            'message': 'Authorization header is required'
        }), 401
    
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({
            'error': 'Expired token',
            'message': 'The token has expired'
        }), 422
    
    # Enable CORS with better configuration
    CORS(app, 
         resources={r"/api/*": {"origins": "*"}},
         methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
         allow_headers=["Content-Type", "Authorization", "X-Requested-With"],
         supports_credentials=True,
         max_age=3600)
    
    # Register blueprints
    from app.auth import bp as auth_bp
    app.register_blueprint(auth_bp, url_prefix='/api/v1/auth')
    
    from app.facilities import bp as facilities_bp
    app.register_blueprint(facilities_bp, url_prefix='/api/v1/facilities')
    
    from app.bookings import bp as bookings_bp
    app.register_blueprint(bookings_bp, url_prefix='/api/v1/bookings')
    
    from app.users import bp as users_bp
    app.register_blueprint(users_bp, url_prefix='/api/v1/users')
    
    from app.admin import bp as admin_bp
    app.register_blueprint(admin_bp, url_prefix='/api/v1/admin')
    
    from app.reviews import bp as reviews_bp
    app.register_blueprint(reviews_bp, url_prefix='/api/v1/reviews')
    
    from app.search import bp as search_bp
    app.register_blueprint(search_bp, url_prefix='/api/v1/search')
    
    from app.analytics import bp as analytics_bp
    app.register_blueprint(analytics_bp, url_prefix='/api/v1/analytics')
    
    # New blueprints for User role
    from app.home import bp as home_bp
    app.register_blueprint(home_bp, url_prefix='/api/v1/home')
    
    from app.venues import bp as venues_bp
    app.register_blueprint(venues_bp, url_prefix='/api/v1/venues')
    
    from app.profile import bp as profile_bp
    app.register_blueprint(profile_bp, url_prefix='/api/v1/profile')
    
    # Register owner blueprint
    from app.owner import bp as owner_bp
    app.register_blueprint(owner_bp, url_prefix='/api/v1/owner')
    
    # Health check endpoint
    @app.route('/api/v1/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'message': 'QuickCourt API is running',
            'database': 'connected' if db.engine.pool.checkedin() >= 0 else 'disconnected'
        })
    
    # Root endpoint
    @app.route('/', methods=['GET'])
    def root():
        return jsonify({
            'message': 'Welcome to QuickCourt API',
            'version': '1.0.0',
            'docs': '/api/v1/docs',
            'health': '/api/v1/health'
        })
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'error': 'Not found', 'message': 'The requested resource was not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        db.session.rollback()
        return jsonify({'error': 'Internal server error', 'message': 'Something went wrong'}), 500
    
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({'error': 'Bad request', 'message': 'Invalid request data'}), 400
    
    # Create database tables
    with app.app_context():
        db.create_all()
    
    return app

from flask import Blueprint

bp = Blueprint('facilities', __name__)

from app.facilities import routes

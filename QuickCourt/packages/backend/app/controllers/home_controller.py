from flask import request, jsonify
from app.services.home_service import HomeService
from app.services.venue_service import VenueService

class HomeController:
    """Controller for home page operations"""
    
    @staticmethod
    def get_home_data():
        """Get home page data"""
        try:
            home_data = HomeService.get_home_data()
            
            return jsonify({
                'status': 'success',
                'message': 'Home data retrieved successfully',
                'data': home_data
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get home data',
                'details': str(e)
            }), 500
    
    @staticmethod
    def get_popular_venues():
        """Get popular venues"""
        try:
            limit = request.args.get('limit', 10, type=int)
            popular_venues = VenueService.get_popular_venues(limit=limit)
            
            return jsonify({
                'status': 'success',
                'message': 'Popular venues retrieved successfully',
                'data': {
                    'venues': popular_venues,
                    'total': len(popular_venues)
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get popular venues',
                'details': str(e)
            }), 500
    
    @staticmethod
    def get_popular_sports():
        """Get popular sports"""
        try:
            limit = request.args.get('limit', 10, type=int)
            popular_sports = VenueService.get_popular_sports(limit=limit)
            
            return jsonify({
                'status': 'success',
                'message': 'Popular sports retrieved successfully',
                'data': {
                    'sports': popular_sports,
                    'total': len(popular_sports)
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get popular sports',
                'details': str(e)
            }), 500

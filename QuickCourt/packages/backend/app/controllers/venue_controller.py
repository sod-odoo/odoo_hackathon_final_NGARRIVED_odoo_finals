from flask import request, jsonify
from app.services.venue_service import VenueService

class VenueController:
    """Controller for venue operations"""
    
    @staticmethod
    def search_venues():
        """Search and filter venues"""
        try:
            # Get search parameters from query string
            search_params = {
                'name': request.args.get('name'),
                'location': request.args.get('location'),
                'sport_type': request.args.get('sport_type'),
                'price_min': request.args.get('price_min', type=float),
                'price_max': request.args.get('price_max', type=float),
                'rating_min': request.args.get('rating_min', type=int),
                'page': request.args.get('page', 1, type=int),
                'per_page': request.args.get('per_page', 20, type=int)
            }
            
            # Remove None values
            search_params = {k: v for k, v in search_params.items() if v is not None}
            
            result = VenueService.search_venues(search_params)
            
            return jsonify({
                'status': 'success',
                'message': 'Venues retrieved successfully',
                'data': result
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to search venues',
                'details': str(e)
            }), 500
    
    @staticmethod
    def get_venue_details(venue_id):
        """Get detailed venue information"""
        try:
            venue_details = VenueService.get_venue_details(venue_id)
            
            if not venue_details:
                return jsonify({
                    'status': 'error',
                    'message': 'Venue not found'
                }), 404
            
            return jsonify({
                'status': 'success',
                'message': 'Venue details retrieved successfully',
                'data': venue_details
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get venue details',
                'details': str(e)
            }), 500

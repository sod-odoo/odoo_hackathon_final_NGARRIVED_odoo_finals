# Utilities package for common functionality

def success_response(data=None, message="Success", status_code=200):
    """Create a standardized success response"""
    response = {
        "success": True,
        "message": message,
        "status_code": status_code
    }
    if data is not None:
        response["data"] = data
    return response, status_code

def error_response(message="An error occurred", status_code=400, details=None):
    """Create a standardized error response"""
    response = {
        "success": False,
        "error": message,
        "status_code": status_code
    }
    if details:
        response["details"] = details
    return response, status_code

def paginate_query(query, page=1, per_page=10):
    """Helper function to paginate SQLAlchemy queries"""
    return query.paginate(
        page=page, 
        per_page=per_page, 
        error_out=False
    )

class QuickCourtException(Exception):
    """Base exception class for QuickCourt application"""
    def __init__(self, message, status_code=500, payload=None):
        super().__init__()
        self.message = message
        self.status_code = status_code
        self.payload = payload

    def to_dict(self):
        rv = dict(self.payload or ())
        rv['message'] = self.message
        rv['status_code'] = self.status_code
        return rv

class ValidationError(QuickCourtException):
    """Raised when data validation fails"""
    def __init__(self, message="Validation error", payload=None):
        super().__init__(message, status_code=400, payload=payload)

class UnauthorizedError(QuickCourtException):
    """Raised when user is not authorized to perform an action"""
    def __init__(self, message="Unauthorized", payload=None):
        super().__init__(message, status_code=401, payload=payload)

class ForbiddenError(QuickCourtException):
    """Raised when access is forbidden"""
    def __init__(self, message="Access forbidden", payload=None):
        super().__init__(message, status_code=403, payload=payload)

class NotFoundError(QuickCourtException):
    """Raised when a resource is not found"""
    def __init__(self, message="Resource not found", payload=None):
        super().__init__(message, status_code=404, payload=payload)

class ConflictError(QuickCourtException):
    """Raised when there's a conflict with existing data"""
    def __init__(self, message="Conflict with existing data", payload=None):
        super().__init__(message, status_code=409, payload=payload)

class BusinessLogicError(QuickCourtException):
    """Raised when business logic validation fails"""
    def __init__(self, message="Business logic error", payload=None):
        super().__init__(message, status_code=422, payload=payload)

class DatabaseError(QuickCourtException):
    """Raised when database operations fail"""
    def __init__(self, message="Database error", payload=None):
        super().__init__(message, status_code=500, payload=payload)

class ExternalServiceError(QuickCourtException):
    """Raised when external service calls fail"""
    def __init__(self, message="External service error", payload=None):
        super().__init__(message, status_code=502, payload=payload)

class RateLimitError(QuickCourtException):
    """Raised when rate limit is exceeded"""
    def __init__(self, message="Rate limit exceeded", payload=None):
        super().__init__(message, status_code=429, payload=payload)

class MaintenanceError(QuickCourtException):
    """Raised when service is under maintenance"""
    def __init__(self, message="Service under maintenance", payload=None):
        super().__init__(message, status_code=503, payload=payload)

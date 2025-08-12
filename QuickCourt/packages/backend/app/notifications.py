"""
Notifications system for QuickCourt backend.
"""

from datetime import datetime
from app import db, mail
from app.models import User
from flask_mail import Message
from flask import current_app

class NotificationType:
    """Notification types."""
    BOOKING_CONFIRMED = 'booking_confirmed'
    BOOKING_CANCELLED = 'booking_cancelled'
    BOOKING_REMINDER = 'booking_reminder'
    FACILITY_APPROVED = 'facility_approved'
    FACILITY_REJECTED = 'facility_rejected'
    PAYMENT_RECEIVED = 'payment_received'
    PAYMENT_FAILED = 'payment_failed'
    REVIEW_RECEIVED = 'review_received'
    SYSTEM_UPDATE = 'system_update'

class Notification:
    """Notification model for storing user notifications."""
    
    def __init__(self, user_id, notification_type, title, message, data=None):
        self.user_id = user_id
        self.notification_type = notification_type
        self.title = title
        self.message = message
        self.data = data or {}
        self.created_at = datetime.utcnow()
        self.read = False
    
    def to_dict(self):
        """Convert notification to dictionary."""
        return {
            'id': getattr(self, 'id', None),
            'user_id': self.user_id,
            'type': self.notification_type,
            'title': self.title,
            'message': self.message,
            'data': self.data,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'read': self.read
        }

def send_email_notification(user_email, subject, body, html_body=None):
    """Send email notification."""
    try:
        msg = Message(
            subject=subject,
            recipients=[user_email],
            body=body,
            html=html_body
        )
        mail.send(msg)
        return True
    except Exception as e:
        current_app.logger.error(f"Failed to send email to {user_email}: {str(e)}")
        return False

def send_booking_confirmation(user_id, booking_details):
    """Send booking confirmation notification."""
    user = User.query.get(user_id)
    if not user:
        return False
    
    subject = "Booking Confirmed - QuickCourt"
    body = f"""
    Dear {user.full_name},
    
    Your booking has been confirmed!
    
    Booking Details:
    - Facility: {booking_details.get('facility_name')}
    - Court: {booking_details.get('court_name')}
    - Date: {booking_details.get('date')}
    - Time: {booking_details.get('time')}
    - Total: ${booking_details.get('total_price')}
    
    Thank you for choosing QuickCourt!
    """
    
    html_body = f"""
    <html>
    <body>
        <h2>Booking Confirmed!</h2>
        <p>Dear {user.full_name},</p>
        <p>Your booking has been confirmed!</p>
        <h3>Booking Details:</h3>
        <ul>
            <li><strong>Facility:</strong> {booking_details.get('facility_name')}</li>
            <li><strong>Court:</strong> {booking_details.get('court_name')}</li>
            <li><strong>Date:</strong> {booking_details.get('date')}</li>
            <li><strong>Time:</strong> {booking_details.get('time')}</li>
            <li><strong>Total:</strong> ${booking_details.get('total_price')}</li>
        </ul>
        <p>Thank you for choosing QuickCourt!</p>
    </body>
    </html>
    """
    
    return send_email_notification(user.email, subject, body, html_body)

def send_booking_reminder(user_id, booking_details):
    """Send booking reminder notification."""
    user = User.query.get(user_id)
    if not user:
        return False
    
    subject = "Upcoming Booking Reminder - QuickCourt"
    body = f"""
    Dear {user.full_name},
    
    This is a reminder for your upcoming booking:
    
    - Facility: {booking_details.get('facility_name')}
    - Court: {booking_details.get('court_name')}
    - Date: {booking_details.get('date')}
    - Time: {booking_details.get('time')}
    
    Please arrive 10 minutes before your scheduled time.
    
    Thank you!
    """
    
    return send_email_notification(user.email, subject, body)

def send_facility_approval_notification(owner_id, facility_name, approved=True):
    """Send facility approval/rejection notification."""
    user = User.query.get(owner_id)
    if not user:
        return False
    
    if approved:
        subject = "Facility Approved - QuickCourt"
        body = f"""
        Dear {user.full_name},
        
        Great news! Your facility "{facility_name}" has been approved.
        It is now live and accepting bookings.
        
        Thank you for being part of QuickCourt!
        """
    else:
        subject = "Facility Application Update - QuickCourt"
        body = f"""
        Dear {user.full_name},
        
        We regret to inform you that your facility "{facility_name}" application 
        could not be approved at this time.
        
        Please review your application and ensure all required information is provided.
        You may reapply after addressing any concerns.
        
        Thank you for your interest in QuickCourt.
        """
    
    return send_email_notification(user.email, subject, body)

def send_welcome_email(user_id):
    """Send welcome email to new users."""
    user = User.query.get(user_id)
    if not user:
        return False
    
    subject = "Welcome to QuickCourt!"
    body = f"""
    Dear {user.full_name},
    
    Welcome to QuickCourt! We're excited to have you join our community.
    
    Get started by:
    1. Exploring available sports facilities
    2. Making your first booking
    3. Discovering new sports and activities
    
    If you have any questions, feel free to contact our support team.
    
    Happy playing!
    The QuickCourt Team
    """
    
    return send_email_notification(user.email, subject, body)

def send_password_reset_email(user_email, reset_token):
    """Send password reset email."""
    reset_url = f"{current_app.config.get('FRONTEND_URL', 'http://localhost:3000')}/reset-password?token={reset_token}"
    
    subject = "Password Reset Request - QuickCourt"
    body = f"""
    You have requested to reset your password.
    
    Click the following link to reset your password:
    {reset_url}
    
    If you didn't request this, please ignore this email.
    
    This link will expire in 1 hour.
    """
    
    html_body = f"""
    <html>
    <body>
        <h2>Password Reset Request</h2>
        <p>You have requested to reset your password.</p>
        <p><a href="{reset_url}">Click here to reset your password</a></p>
        <p>If you didn't request this, please ignore this email.</p>
        <p><small>This link will expire in 1 hour.</small></p>
    </body>
    </html>
    """
    
    return send_email_notification(user_email, subject, body, html_body)

def create_in_app_notification(user_id, notification_type, title, message, data=None):
    """Create an in-app notification."""
    notification = Notification(user_id, notification_type, title, message, data)
    
    # In a real implementation, you would save this to a notifications table
    # For now, we'll just return the notification object
    return notification

def mark_notification_read(notification_id):
    """Mark a notification as read."""
    # In a real implementation, you would update the database
    # For now, we'll just return success
    return True

def get_user_notifications(user_id, limit=20, unread_only=False):
    """Get notifications for a user."""
    # In a real implementation, you would query the database
    # For now, we'll return an empty list
    return []

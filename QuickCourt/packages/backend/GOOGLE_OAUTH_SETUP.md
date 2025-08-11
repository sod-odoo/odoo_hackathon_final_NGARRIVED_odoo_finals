# Google OAuth Setup Guide

This guide will help you set up Google OAuth for QuickCourt authentication.

## Prerequisites

1. A Google account
2. Access to Google Cloud Console

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API and Google OAuth2 API

## Step 2: Configure OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in the required information:
   - App name: QuickCourt
   - User support email: your-email@gmail.com
   - Developer contact information: your-email@gmail.com
4. Add scopes:
   - `openid`
   - `https://www.googleapis.com/auth/userinfo.email`
   - `https://www.googleapis.com/auth/userinfo.profile`
5. Add test users if needed

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Set the following:
   - Name: QuickCourt Web Client
   - Authorized JavaScript origins: `http://localhost:5174`
   - Authorized redirect URIs: `http://localhost:5174/auth/google/callback`
5. Click "Create"

## Step 4: Get Your Credentials

After creation, you'll get:
- **Client ID**: A long string ending with `.apps.googleusercontent.com`
- **Client Secret**: A shorter string

## Step 5: Configure Environment Variables

Create a `.env` file in the backend directory with:

```bash
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
GOOGLE_REDIRECT_URI=http://localhost:5174/auth/google/callback
```

## Step 6: Test the Integration

1. Start your backend server
2. Start your frontend
3. Click "Continue with Google" on the login page
4. You should be redirected to Google's OAuth consent screen
5. After authorization, you'll be redirected back to QuickCourt

## Troubleshooting

### Common Issues:

1. **"Google OAuth not configured" error**
   - Check that your `.env` file has the correct credentials
   - Restart your backend server after adding environment variables

2. **"Invalid redirect URI" error**
   - Ensure the redirect URI in Google Cloud Console matches exactly
   - Check for typos in the URI

3. **CORS errors**
   - Make sure your backend CORS settings include `http://localhost:5174`
   - Restart your backend server after CORS changes

4. **"Access blocked" error**
   - Check that your OAuth consent screen is properly configured
   - Verify that the required scopes are added

## Security Notes

- Never commit your `.env` file to version control
- Use different OAuth credentials for development and production
- Regularly rotate your client secrets
- Monitor OAuth usage in Google Cloud Console

## Production Considerations

For production deployment:
1. Update redirect URIs to your production domain
2. Add production domain to authorized JavaScript origins
3. Set up proper SSL certificates
4. Configure proper CORS settings for production domains

# Plan: Authentication & Route Protection

## Problem Statement
The Dashboard and Chat features currently throw "Unauthorized" errors when accessed by a logged-out user. There is no UI for users to sign in or sign up, and the middleware does not redirect unauthorized requests to a login page.

## Proposed Solution
Implement a standard Supabase Authentication flow using Next.js Server Actions and Middleware.

### 1. New Pages
- `/login`: Form for email/password login and signup.
- `/auth/callback`: Route handler for Supabase PKCE flow (if needed for email confirmations).

### 2. Server Actions (`app/actions/auth.ts`)
- `signIn(email, password)`: Logs the user in.
- `signUp(email, password)`: Creates a new user.
- `signOut()`: Logs the user out.

### 3. Middleware Protection (`middleware.ts`)
Update the middleware to:
- Detect if a user is authenticated.
- Redirect unauthenticated requests to `/dashboard` or `/` (if we want to protect the chat) to `/login`.
- Allow public access to `/login` and static assets.

### 4. UI Updates
- **Chat Header**: Add a "Sign In" button if logged out, or user icon/Logout if logged in.
- **Dashboard**: Ensure it handles the "Unauthorized" state by redirecting (via middleware) or showing a login prompt.

## Implementation Plan

### Phase 1: Auth Pages & Actions
- [ ] Create `app/login/page.tsx` with a basic email/password form.
- [ ] Create `app/actions/auth.ts` with `signIn`, `signUp`, and `signOut` actions.
- [ ] Add a logout button to the `ChatInterface` header.

### Phase 2: Middleware & Redirection
- [ ] Update `middleware.ts` to redirect authenticated users away from `/login` and unauthenticated users TO `/login` for protected routes (`/dashboard`).

### Phase 3: Polish
- [ ] Add loading states to auth buttons.
- [ ] Implement user profile display (mini-avatar or email) in header.

## Verification
- **Manual Verification**:
    - Visit `/dashboard` while logged out -> expect redirect to `/login`.
    - Sign up with a test email.
    - Post a message in Chat -> verify it saves to the private user account.
    - Visit `/dashboard` -> verify charts show data.
    - Log out -> expect redirect to `/login` or home.

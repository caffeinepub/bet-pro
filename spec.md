# Bet-Pro

## Current State
New project, no existing application files.

## Requested Changes (Diff)

### Add
- Login modal overlay that blurs the content behind it; dismissed after entering a username (min 4 chars)
- Left sidebar navigation with BET-PRO branding and sport categories: Cricket, Football, Casino
- Top header showing "Live Sports" title and logged-in user info (username + wallet balance ₹5,000) after login
- Betting cards grid showing live matches with team names, league/competition label, and odds buttons
- Wallet balance display in header
- Register link (non-functional placeholder) in login modal

### Modify
N/A

### Remove
N/A

## Implementation Plan
- Backend: store users and wallet balances; support login (username + password), register, get wallet balance
- Frontend: React app with login modal state, sidebar nav, match cards, user context after login
- Sample matches: India vs Pakistan (Asia Cup), Real Madrid vs Barca (La Liga), plus a few more
- After login, blur is removed and user info shown in header

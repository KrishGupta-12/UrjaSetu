# **App Name**: UrjaSetu

## Core Features:

- User Authentication: Secure user authentication via Google OAuth and Email/Password with strong password rules.
- Token Purchase: Enable users to purchase solar tokens using Stripe for fiat payments and a demo MetaMask integration for cryptocurrency payments.
- Holdings Display: Display user holdings of solar tokens with farm cards and percentage ownership.
- Distribution History: Show distribution history (month, kWh, ₹ credit, status) in a table.
- Admin Panel: Provide an admin panel for managing farms (CRUD operations), uploading monthly outputs (CSV/Google Sheets), and executing distributions.
- Manual Distribution Tool: Admin tool to manually trigger monthly distribution with a dry-run mode for previewing results before execution using a calculation to decide user share of available energy. The output displays estimated kwh, generated credits in rupees
- Payment Processing: Stripe webhook processing for handling successful payments, updating user holdings, and sending confirmation emails.
- AI Chatbot: Gemini powered chatbot to explaining tokenomics to users in plain language (AI Chatbot: 'Ask Urja').
- Predictive Solar Output Modeling: Use AI to run predictive solar output modeling.
- Admin Report Generator: Use AI to generate farm summaries and reports.

## Style Guidelines:

- Base: White (#ffffff)
- Accent: Warm Yellow (#FFD54F)
- Secondary: Orange (#FB8C00)
- Text: Charcoal Gray (#333333)
- Mobile-first responsive grid.
- Rounded cards (2xl), soft shadows.
- Sticky navbar with logo + minimal links (Home, Buy, Dashboard, About).
- Headlines → Space Grotesk
- Body → Inter
- Code / Smart Contract Logs → Source Code Pro
- Solar panels, energy, wallet, distribution, users. Use lucide-react icons for consistency.
- Smooth transitions on card hover.
- Subtle fade-ins for loading states.
- Confetti / solar glow effect when purchase succeeds.
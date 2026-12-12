# Lumi: AI Chatbot Using Dialogflow (Intelligent Multi-Service Agent)

## Run
1. Install Node.js (LTS version) from nodejs.org
2. Open this folder in VS Code, then open a terminal
3. `npm install`
4. `npm run dev` and open the address it prints (usually http://localhost:5173)

Demo logins (password Demo@123): demo@lumi.edu (University), it@lumi.com (IT Support)

## Module U1 (done)
Pages: Splash, Intro slides, Choose Service, Landing, Register, Login, Forgot Password, Dashboard, Profile (with password change), Account Activity, plus a 404 page.

## Demo mode
Accounts and activity are stored in the browser (`src/services/api.js`). This is not secure authentication.
The Oracle 19c backend will replace it; dashboard chat and ticket figures are sample data until then.

## Domains
University Services and IT Support are configured in `src/config/services.js`.

## Planned stack
React + Tailwind, Java Spring Boot REST API, Oracle 19c, Dialogflow ES.
cloudflare deployement setup

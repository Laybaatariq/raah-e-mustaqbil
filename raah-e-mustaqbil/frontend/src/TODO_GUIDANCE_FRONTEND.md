# TODO: Raah-e-Mustaqbil AI Frontend Redesign

## Phase 1 — Routing + shell
- [x] Reconfirm current routing and legacy chat widgets usage
- [ ] Update `src/App.jsx`:
  - [ ] Add routes for the new guidance experience (dashboard, profile, results)
  - [ ] Switch `/dashboard` to `GuidanceDashboard`
  - [ ] Remove legacy floating chat widgets (`PremiumChatbot`, `HumraahiChat`) from main layout

## Phase 2 — Dashboard + agent cards
- [ ] Implement `src/pages/GuidanceDashboard.jsx`
- [ ] Implement agent card grid UI with required colors/icons/status and Start buttons
- [ ] Add Recent Activity + Quick Tips blocks

## Phase 3 — Chat window + workflow steps
- [ ] Implement chat window components:
  - [ ] `src/components/guidance/chat/AgentChatWindow.jsx`
  - [ ] Message bubbles styling
  - [ ] Typing indicator + auto-scroll
  - [ ] "New Chat" button
  - [ ] Disclaimer footer
- [ ] Implement workflow step indicator component

## Phase 4 — Results + profile
- [ ] Implement `src/pages/AgentResultsPage.jsx`
- [ ] Implement `src/pages/ProfilePage.jsx`

## Phase 5 — State persistence + theme toggle
- [ ] Implement `src/context/GuidanceContext.jsx` (localStorage persistence)
- [ ] Add light/dark mode toggle

## Phase 6 — API integration
- [ ] Extend `src/services/api.js` with webhook helpers
- [ ] Wire chat send + results generation to mock data (until backend endpoints confirmed)

## Phase 7 — Polish
- [ ] Framer-motion transitions (if installed)
- [ ] Responsive improvements + hamburger menu
- [ ] Keyboard shortcuts: Enter send, Escape close


# Project Development Plan

## Phase 1: Frontend Setup & Foundations [COMPLETED]
- [x] Initialize Vite project in `frontend/`
- [x] Configure Vitest with JSDOM
- [x] Set up Tailwind CSS v4 via `@tailwindcss/vite`
- [x] Define TypeScript types (`Pet`, `FilterCriteria`)
- [x] Smoke test setup with `vitest`

## Phase 2: API Service Layer [TODO]
- [ ] Implement API client (fetch wrapper)
- [ ] Create Pet Service to interact with `http://localhost:8000/pets`
- [ ] Mock API for testing (MSW)

## Phase 3: Bento Grid Layout [TODO]
- [ ] Implement Main Grid Shell
- [ ] Build Bento Item component
- [ ] Style with Glassmorphism (Tailwind)

## Phase 4: Interactions & Filtering [TODO]
- [ ] Implement filter functionality
- [ ] Connect frontend to backend filtering

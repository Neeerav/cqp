# Implementation Plan - Contextual Integration Features

## Goal Description
Enhance the existing Sauce Labs prototype to demonstrate the contextual integration strategy between Sauce Labs and Backtrace. This will showcase how crash debugging is embedded directly into the testing workflow through three key use cases.

## User Review Required

> [!IMPORTANT]
> This implementation will add new views and state management to the existing prototype. The integration toggle will control feature visibility across multiple views.

## Proposed Changes

### State Management
#### [NEW] [useIntegrationContext.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/hooks/useIntegrationContext.jsx)
- Create React Context for managing Backtrace integration state
- Track toggle state (enabled/disabled)
- Track user tier (Free/Enterprise)
- Provide global state access across components

---

### Use Case 1: Project Settings (2-Minute Integration)
#### [NEW] [Settings.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/pages/Settings.jsx)
- Create Settings page with "Crash & Error Reporting" section
- Add toggle switch for "Enable Backtrace Debugging"
- Show success toast on toggle activation
- Display integration status and configuration options

---

### Use Case 2: Test Results Dashboard (Discovery)
#### [MODIFY] [Dashboard.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/pages/Dashboard.jsx)
- Add expandable test run details
- Show conditional "Backtrace Integration" card when toggle is ON
- Display promotional banner when toggle is OFF
- Add "Deep Dive: View Root Cause" CTA button

#### [NEW] [TestDetails.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/components/TestDetails.jsx)
- Create expandable test details component
- Show stack trace preview
- Display Backtrace integration card conditionally
- Handle navigation to Backtrace Debugger

---

### Use Case 3: Backtrace Debugger (Value Realization)
#### [NEW] [BacktraceDebugger.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/pages/BacktraceDebugger.jsx)
- Create Backtrace Debugger interface
- Display crash ID and session correlation
- Show mock stack trace
- Add "Solution Summary" section
- Implement "AI Root Cause Analysis" with tier-gating
- Show upgrade modal for Free tier users

---

### Navigation & Routing
#### [MODIFY] [Layout.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/components/Layout.jsx)
- Add Settings navigation item
- Update active state management
- Support view switching

#### [MODIFY] [App.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/App.jsx)
- Implement view routing logic
- Wrap app with IntegrationContext provider
- Handle navigation between views

---

### UI Components
#### [NEW] [Toast.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/components/Toast.jsx)
- Create toast notification component
- Support success/info/warning/error types
- Auto-dismiss functionality

#### [NEW] [UpgradeModal.jsx](file:///Users/neerav/.gemini/antigravity/scratch/src/components/UpgradeModal.jsx)
- Create upgrade modal for tier-gating
- Display Enterprise features
- Pricing comparison

## Verification Plan

### Manual Verification
1. **Settings Flow**: Toggle Backtrace integration ON/OFF and verify toast appears
2. **Dashboard Discovery**: Click failed test and verify conditional UI based on toggle state
3. **Debugger Access**: Click "Deep Dive" and verify Backtrace Debugger loads
4. **AI Analysis Gating**: Click "AI Root Cause Analysis" and verify upgrade modal for Free tier
5. **Navigation**: Test sidebar navigation between all views
6. **State Persistence**: Verify toggle state persists across view changes

### Automated Tests
- Build verification: `npm run build`
- Lint check: `npm run lint`

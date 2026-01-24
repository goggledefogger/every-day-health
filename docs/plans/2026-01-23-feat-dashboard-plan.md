# Plan: Dashboard & Visualization

## Introduction
This plan addresses the "Dashboard" phase of the Everyday Health MVP. The goal is to visualize the user's health data (sleep, pain, energy) over time, turning raw logs into actionable insights.

## Problem Statement
Users have been logging data via chat, but currently can only see the logs in the database. They need a way to visualize their progress and trends to understand their health baseline.

## User Needs (from PRD)
- **Glanceable Insights**: Trends over absolute numbers.
- **Key Metrics**: Sleep quality, Energy level, Overall pain (1-5 scale).
- **Timeline**: A chronological feed of recent entries with AI summaries.

## Proposed Solution

### 1. New Page: `/dashboard`
- A dedicated route for insights.
- **Header**: Date range selector (default: Last 7 days).
- **Stat Cards**: Top-level averages (Avg Sleep, Avg Pain).
- **Main Charts**:
    - **Health Trends**: Line chart overlaying Sleep Quality, Energy, and Pain.
- **Recent Activity**: A list of the latest 5 check-ins with their summaries.

### 2. Tech Stack Additions
- **Char library**: `recharts` (Standard for React, highly customizable).
- **Date handling**: `date-fns` (Already likely needed, or native `Intl`).

### 3. Server Actions & Data Fetching
- `getDashboardData(days: number)`: Fetches entries and metrics for the specified range.
- **Optimization**: Fetch data on the server, pass to client components for rendering.

## Implementation Plan

### Phase 1: Setup & Data Fetching
- [x] Install `recharts`
- [x] Create `app/dashboard/page.tsx` (Skeleton)
- [x] Implement `getDashboardData` in `app/actions/dashboard.ts`
    - Join `entries` with `daily_metrics`.
    - Order by date descending.
    - Limit to requested range.

### Phase 2: Chart Components
- [x] Create `components/dashboard/health-trends-chart.tsx`
    - Line chart with custom tooltips.
    - Color coding: Sleep (Blue), Energy (Yellow/Orange), Pain (Red).
- [x] Create `components/dashboard/stat-cards.tsx`
    - Simple grid of cards showing averages.

### Phase 3: Timeline Feed
- [x] Create `components/dashboard/recent-entries.tsx`
    - List view of `entries`.
    - Show Date, Time, AI Summary.
    - Expandable details (optional for MVP, stick to simple list first).

### Phase 4: Integration & Polish
- [x] Add "Dashboard" link to main Navigation.
- [x] Add empty states (prompts to check in if no data).

## Verification
- **Automated Tests**:
    - Unit tests for `getDashboardData` (logic check).
    - Component rendering tests.
- **Manual Verification**:
    - Populate DB with 3-4 days of dummy data.
    - Verify charts render correct trends.
    - Verify timeline shows latest entries.

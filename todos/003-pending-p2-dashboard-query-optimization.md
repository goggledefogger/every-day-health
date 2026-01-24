---
status: pending
priority: p2
tags: [code-review, performance]
---
# Problem Statement
The `getDashboardData` server action currently fetches and calculates trends for a hardcoded 7-day window. As user data grows over months/years, these un-indexed queries will slow down.

# Proposed Solutions
1. **Database Indices**: Ensure `user_id` and `date` have composite indices on both `daily_metrics` and `entries` tables.
2. **Pagination**: Implement a `limit` or `offset` if the Recent Activity list becomes large (e.g., > 20 entries).
3. **Date Range Selection**: Update the server action to accept a `days` parameter and provide a UI selector on the Dashboard.

# Verification checklist

## Automated
Run `node --test core.test.js workspace.test.js` on Node 20+. These tests cover quote arithmetic, validation, backup round trips, cash reporting, analytics, deadlines and CSV serialization.

## Manual browser checks
Serve the repository locally, then repeat on desktop and mobile browsers:
1. Load the fictional sample workspace. Confirm overview totals match the sample records and navigation works.
2. Create, edit and remove a partnership. Filter by status; verify deadline and outstanding payment totals.
3. Calculate a sponsorship quote and transfer it into a new partnership. Verify fees and usage duration.
4. Add content, change its stage to Published and verify it disappears from upcoming work.
5. Add an analytics record and verify the platform breakdown and weighted engagement. Edit rather than duplicate snapshots.
6. Add income and expense transactions, change report month and compare the cash totals.
7. Export a CSV containing quotes and formula-like text; inspect serialization in a text editor before opening it in a spreadsheet.
8. Export a JSON backup; clear the workspace, restore it and compare records. Attempt to import malformed JSON and duplicate IDs; confirm existing records are retained.
9. Refresh and verify persistence. Test denied storage and full storage; confirm useful error messages.
10. Navigate using only the keyboard, check visible focus and inspect layout at narrow widths.

Record browser/version, expected versus actual behavior, and screenshots without real private data when reporting defects.

## Scope
Unit tests do not establish browser compatibility, security, accessibility compliance or production readiness. Do not claim a check passed unless it was actually executed. No real-world adoption metrics have been collected.

# Specification

## Summary
**Goal:** Integrate the newly uploaded memory photo into Box 4 (“Surprise 🎁”) and ensure all Box 4 memory images render correctly in production.

**Planned changes:**
- Add `IMG_20260211_141324-1.png` to `frontend/public/assets/memories/` as a static asset included in production builds.
- Update `frontend/src/boxes/Box4Surprise.tsx` so at least one stacked memory photo uses `/assets/memories/IMG_20260211_141324-1.png` and renders normally.
- Verify/fix Box 4’s memory photo filenames/paths so all three referenced photos match actual files in `frontend/public/assets/memories` and none fall back to an error placeholder.

**User-visible outcome:** Opening Box 4 (“Surprise 🎁”) shows three stacked memory photos (including the newly uploaded one) with no broken-image icons, and tapping the new photo still triggers the existing heart-shower burst animation.

# Sherry & Merin Love Tribute

## Current State
The project is a game-themed RPG website ("Love's Quest") with a turn-based card battle game, story timeline, and pixel art. The user wants a completely new website — different aesthetic, no game.

## Requested Changes (Diff)

### Add
- **New aesthetic**: Modern romantic editorial — dark navy header/footer, soft pastel/jewel tone body, serif + sans-serif typography, floating heart particle animations
- **"I Love You" in 50 languages**: Beautiful card grid with language name, native script, romanization where needed, and decorative heart motif
- **Spotify album playlist**: A curated list of love story songs relevant to Sherry & Merin's story, displayed as a styled playlist card with song names, artists, and an embedded/styled player (Spotify embed or styled static player)
- **60,000 Reasons I Love Merin**: Infinite scroll feed of 60,000 unique reasons across 20+ categories, each unique with no adjacent duplicate themes, with search functionality
- **Navigation**: Sticky header with links to all sections — Languages, Playlist, Reasons
- **Floating hearts background animation**
- **Footer** with "Built with love by Sherry for Merin"

### Modify
- Complete visual overhaul — remove all game/RPG styling, pixel art, and gaming effects

### Remove
- Entire game (card battle RPG, devil waves, game UI)
- Story timeline section (can be referenced in reasons/copy)
- All game assets and pixel art

## Implementation Plan
1. Backend: Store/serve 60,000 reasons with pagination and search
2. Frontend:
   - New App.tsx with romantic editorial design (dark navy, pastel, serif)
   - Hero section with Sherry & Merin branding
   - Languages section: 50-language card grid with animations
   - Spotify playlist section: styled player with 15-20 curated songs
   - 60,000 Reasons section: infinite scroll with search, generated client-side from seeded categories
   - Floating heart particles background animation
   - Sticky nav header and footer

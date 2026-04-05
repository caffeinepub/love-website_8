# Love Website

## Current State
The site currently has: Hero, FiftyThousandReasons, RevealReason, ReasonCards, SweetMessage sections. The TwentyFiveLanguages component exists in the codebase but is NOT rendered in App.tsx. The Header and Footer have nav links pointing to 'home', 'fifty-thousand', and 'messages'. Hero subtitle reads: '50,000 reasons, 25 languages, 42 love letters — all for you'

## Requested Changes (Diff)

### Add
- TwentyFiveLanguages section back into App.tsx (it's already coded in TwentyFiveLanguages.tsx, just needs to be imported and placed in the render)
- Add 'Languages' nav link in Header pointing to 'languages' section

### Modify
- App.tsx: remove RevealReason, ReasonCards, SweetMessage from the render; add TwentyFiveLanguages after FiftyThousandReasons
- Hero.tsx: update subtitle text to '50,000 reasons + I love you in 25 languages — all for Merin'
- Header.tsx: update NAV_LINKS to include Languages section, remove any stale 'messages' links
- Footer.tsx: update FOOTER_LINKS to reflect the two main sections: Reasons and Languages

### Remove
- RevealReason, ReasonCards, SweetMessage components from App.tsx render (files can remain but are not used)

## Implementation Plan
1. Update App.tsx: remove RevealReason/ReasonCards/SweetMessage imports and JSX; add TwentyFiveLanguages import and render it after FiftyThousandReasons
2. Update Hero.tsx subtitle
3. Update Header.tsx NAV_LINKS
4. Update Footer.tsx FOOTER_LINKS

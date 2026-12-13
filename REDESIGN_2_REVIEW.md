# Preview 2.0 — owner review

The default Albanian site is at /. English pages use /en. Legacy /sq URLs and earlier practice slugs redirect. Each language has 11 practice pages and eight general preparation guides. Edit paired translations in src/lib/content.ts and contact settings in src/lib/site.ts.

- Original logo and office image retained. The eight illustrative scenes are generated, including the aerial port and airport. They do not document specific locations or events. Verify licences before substituting real footage.
- Company formation, employment, banking and financial law, general corporate law, specialist investment or property work, standalone commercial litigation and broader support for foreign nationals need confirmation. The site limits service descriptions to documented areas. Publication guides make no claims about current legislation.
- The privacy and disclaimer texts need owner review against actual data handling before release.
- Both map buttons use the owner's original Google Maps short link. Select Directions in Google Maps. The embedded area is centred between the two supplied points, with no unverified business pin or precise geo schema.
- Consultation opens a WhatsApp draft. Email, direct chat and phone are available separately. There is no automatic appointment confirmation.
- Preview only. Production release requires explicit owner approval.

## Cinematic preview

The 32-second silent film in public/cinema uses original rendered animation with generated scenery. Business figures are animated silhouettes. No shot should be described as location footage. The widescreen and portrait edits have eight chapters of four seconds each, with matching keyframes for seeking. The numbered MP4 files are short, single-play chapter excerpts for internal pages. Keep these timings in sync with src/components/useCinema.ts when changing the edit.

Check the landing page with motion enabled and disabled. The film should pause below the fixed header, resume on return unless paused by the visitor, and stay unloaded until Play when reduced motion or data saving is enabled.

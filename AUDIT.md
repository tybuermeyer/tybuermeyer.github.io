# Audit: tybuermeyer.myportfolio.com (27 Nov 2026)

## Pages
| Route | Content |
|---|---|
| `/` and `/video` | "Videography" gallery: JMU SACM Work (2026), Portugal (2025), Ireland/Demark (2025) |
| `/work` | "Photography" gallery: Ireland/Demark, Portugtal, Helping serve the community, Savannah (all 2025) |
| `/about-me` | Portrait on the left, Georgia 25px bio on the right |
| `/contact` | Name, email and message form |
| 3 video projects | Adobe CCV video embeds and centred text, side by side or stacked |
| 4 photo projects | Title, grey description, justified photo grid that opens a lightbox |

## Interactions tested
- **Nav:** grey (#999) links turn #191919 on hover; the active gallery is weight 500. The logo links to Photo.
- **Gallery covers:** image 60% and panel 40%, alternating sides, 450px tall. On hover the image darkens to 50% #191919 and the panel turns #191919 with white text (0.2s).
- **Photo grid → lightbox:** white full-screen viewer. Close (X) is top right, the left and right 30% of the screen are prev/next areas, and Esc works.
- **"You may also like":** 3 random projects from the same gallery. Shows 2 at 932px and below, 1 at 540px and below.
- **Contact:** an empty submit shows red borders and "This field is required". On success it shows "Thank you!".
- **Back-to-top:** 60px grey circle, fixed bottom right, hidden at 932px and below.
- **Page load:** fades in.
- **932px and below:** hamburger menu, full-screen white overlay with centred links and an X to close.
- **540px and below:** covers stack (image above, title below).

## Problems on the live site
- Typos: "Portugtal", "Ireland/Demark", "lense", "Center of Multicultural Centers".
- Two projects are both titled "Ireland/Demark" (one photo, one video).
- The footer says "Powered by Adobe Portfolio". The replica uses "© 2026 Ty Buermeyer".
- No social links and no email anywhere.
- About and Contact are not highlighted in the nav when you are on them. The replica highlights them.
- Images have empty alt text.

## Differences in the replica
- Font: Libre Franklin instead of the Adobe Fonts Franklin Gothic.
- Hash URLs (`#/portugtal`), so it runs from a file or any static host.
- The contact form needs an endpoint or email set in `content.js`.
- The lightbox adds visible arrows, a counter and swipe on phones.

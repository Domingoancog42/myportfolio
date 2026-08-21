# Certificate images

Drop your certificate scans or screenshots in this folder, then point each entry in
`src/manga/portfolioData.js` at the file name.

```js
image: certificateImage('responsive-web-design.png'),
```

## File names the example data expects

| File | Certificate |
| --- | --- |
| `responsive-web-design.png` | Responsive Web Design |
| `javascript-algorithms.png` | JavaScript Algorithms and Data Structures |
| `react-frontend.png` | React Front-End Development |
| `database-sql.png` | Database Design and SQL Fundamentals |
| `flutter-mobile.png` | Mobile App Development with Flutter |
| `cybersecurity-essentials.png` | Cybersecurity Essentials |

Any file missing from this folder is fine — the card falls back to a drawn manga
seal showing the issuer initials and the date, so nothing appears broken.

## Tips

- Landscape images look best; cards crop to a 208px-tall frame and the full sheet
  is shown in the viewer when a card is clicked.
- Keep files under ~500 KB so the page stays fast. PNG or JPG both work.
- PDFs are not rendered — export a page to an image first.

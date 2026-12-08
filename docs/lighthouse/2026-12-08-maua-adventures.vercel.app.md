# Lighthouse, 2026-12-08

Lighthouse 13.7.0 against https://maua-adventures.vercel.app, one run per page and device.

The machine that ran Lighthouse was building other projects at the same time (load average
12 to 20 on 12 cores). Lighthouse measures Total Blocking Time on the local CPU, so blocking time
and the mobile Performance scores here are higher and move more between runs than they would on
an idle machine; `/impressum`, a static text page, shows 2.5 s of blocking time.

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 85 | 100 | 100 | 100 |
| `/de` | mobile | 86 | 100 | 100 | 100 |
| `/ar` | mobile | 67 | 100 | 100 | 100 |
| `/kilimanjaro` | mobile | 70 | 100 | 100 | 100 |
| `/kilimanjaro/lemosho-8-days` | mobile | 83 | 100 | 100 | 100 |
| `/kilimanjaro/faq` | mobile | 70 | 100 | 100 | 100 |
| `/safaris` | mobile | 86 | 100 | 100 | 100 |
| `/impressum` | mobile | 69 | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/de` | desktop | 77 | 100 | 100 | 100 |
| `/ar` | desktop | 100 | 100 | 100 | 100 |
| `/kilimanjaro` | desktop | 89 | 100 | 100 | 100 |
| `/kilimanjaro/lemosho-8-days` | desktop | 99 | 100 | 100 | 100 |
| `/kilimanjaro/faq` | desktop | 100 | 100 | 100 | 100 |
| `/safaris` | desktop | 100 | 100 | 100 | 100 |
| `/impressum` | desktop | 100 | 100 | 100 | 100 |

## Audits that did not pass

### `/` on mobile

- performance: First Contentful Paint (1.3 s)
- performance: Total Blocking Time (580 ms)
- performance: Speed Index (2.4 s)

### `/de` on mobile

- performance: First Contentful Paint (1.2 s)
- performance: Total Blocking Time (530 ms)
- performance: Speed Index (2.1 s)

### `/ar` on mobile

- performance: First Contentful Paint (1.2 s)
- performance: Total Blocking Time (1,070 ms)
- performance: Cumulative Layout Shift (0.169)
- performance: Speed Index (4.6 s)

### `/kilimanjaro` on mobile

- performance: First Contentful Paint (1.5 s)
- performance: Total Blocking Time (2,670 ms)
- performance: Speed Index (2.7 s)

### `/kilimanjaro/lemosho-8-days` on mobile

- performance: First Contentful Paint (1.5 s)
- performance: Largest Contentful Paint (1.8 s)
- performance: Total Blocking Time (620 ms)
- performance: Speed Index (2.6 s)

### `/kilimanjaro/faq` on mobile

- performance: Total Blocking Time (3,950 ms)
- performance: Speed Index (2.8 s)

### `/safaris` on mobile

- performance: First Contentful Paint (1.4 s)
- performance: Largest Contentful Paint (2.2 s)
- performance: Total Blocking Time (470 ms)
- performance: Speed Index (2.3 s)

### `/impressum` on mobile

- performance: First Contentful Paint (1.4 s)
- performance: Total Blocking Time (2,490 ms)
- performance: Speed Index (3.9 s)

### `/` on desktop

- performance: Speed Index (0.9 s)

### `/de` on desktop

- performance: Total Blocking Time (470 ms)
- performance: Speed Index (1.8 s)

### `/kilimanjaro` on desktop

- performance: Total Blocking Time (270 ms)
- performance: Speed Index (1.2 s)

### `/kilimanjaro/lemosho-8-days` on desktop

- performance: Cumulative Layout Shift (0.05)
- performance: Speed Index (1.0 s)

### `/impressum` on desktop

- performance: Speed Index (0.8 s)

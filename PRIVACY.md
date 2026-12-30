# Privacy Policy

_Last updated: December 30, 2026_

direct-img.link has no accounts, sets no cookies and sells no data. Here is what is collected when you use it.

## IP addresses

- Your IP address is used for rate limits. For the daily search limit it is stored only as a hash with the date, plus a counter, and deleted after about a day.
- Cloudflare also uses it for burst rate limiting and security.

## Searches and images

- A query that isn't cached is sent to Brave Search or Firecrawl (always the same one first), and to the other if that one returns nothing or is down. free.direct-img.link uses Openverse and/or Wikimedia Commons instead. Searches and downloads run from direct-img.link's servers, so your IP address never reaches these providers or the sites the images come from.
- Each query, with its `i` and `src` options, and its image are cached for up to 90 days. Failed searches are remembered for 24 hours.
- The cache is shared: anyone sending the same query and options gets the same image.

## Alerts

Queries and IP addresses can appear in push notifications (ntfy) sent to the maintainer to watch usage and abuse.

## Analytics

Visits are counted by [GoatCounter](https://www.goatcounter.com) and, on the homepage, by c, a self-hosted counter at c.direct-img.link. Neither uses cookies.

- The homepage loads GoatCounter's script, which records the visit, the referring page and your screen width.
- The homepage also loads c's script. c keeps a log for 90 days of the page and its query string, the referring page, your browser, language, time zone and screen, but not your IP address. If your browser blocks GoatCounter, c passes the visit on to it, IP address included.
- Every image request is reported to GoatCounter from the server, with the query, any `?i=` or `?src=`, the referring page (such as the site embedding the image), your user agent and your IP address.
- GoatCounter uses the IP address and user agent to work out your country, browser and system and to count unique visitors, and [doesn't store either](https://www.goatcounter.com/help/sessions).

## Newsletter

- Signing up on the homepage stores your email address, the date and your IP address at newsletter.planetrenox.com, also on Cloudflare. The address is only used for emails about direct-img.link.
- [Cloudflare Turnstile](https://www.cloudflare.com/privacypolicy/) on the form blocks bots.
- The maintainer gets an ntfy notification with your email address when you sign up or unsubscribe.
- Every email has an unsubscribe link, which stops all emails right away.

## Third parties

- [Cloudflare](https://www.cloudflare.com/privacypolicy/) runs the service and processes every request.
- The homepage loads GitHub's Sponsor button under GitHub's [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), and Cloudflare Turnstile for the newsletter form.

## Changes

This policy can change at any time. The date above shows the latest version.

## Contact

[contact@direct-img.link](mailto:contact@direct-img.link)

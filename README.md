# Pack to Paid

GitHub Pages publishes the main branch from the repository root. The Bangla homepage is / and the English page is /en/. Edit build.mjs and run `node build.mjs` to regenerate both static pages. Commit both outputs. The older Bangla guide lives in guide.html. Keep lessons.js indices stable for existing #lesson-N links.

Preview the repository root with `python3 -m http.server 4747 --bind 127.0.0.1`. Use a clean browser and decline analytics for local work.

## Measurement

The public GA4 measurement ID in measure.js belongs to the CODFlow property. No Measurement Protocol secret belongs on GitHub Pages. After analytics consent, website_demo_started records first interaction per demo run and website_booking_demo records the simulated booking. shopify_install_click records a click to the official listing. Parameters include placement (header, hero, demo, plan_free, plan_growth, plan_pro or a guide location) and site_language (bn or en). Shopify records completed installs separately. Never sum clicks and installs. The outgoing links carry utm_source=packtopaid, utm_medium=referral, utm_campaign=codflow_bn or codflow_en and utm_content for placement.

To check a release, test both languages on a phone and desktop. Set the demo to two shirts, Sylhet and Pathao. The expected payout is ৳1,290. Check reset, the plan buttons, consent controls and /#lesson-2.

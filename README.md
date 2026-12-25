BriefReady

Turns a client's rough request into a draft brief that separates what was said from what still needs an answer.

Live site: https://satya120108.github.io/BriefReady-stacknova

Team: STACKNOVA (solo), Talla Satya Saketh

The problem

"Make me a website ASAP" does not say which pages, which features, what deadline or what "done" means. Guessing leads to disputes and unpaid work. BriefReady is for freelancers, small studios and early-career developers.

How it works
Paste the client's request and review it.
Each point is labelled Confirmed (with the client's words), Unclear or Missing.
Send the questions, then add the client's answers.
Save the agreed brief and check later messages for new work.
Features

Round 3 improvements

Client reply update with a change log
Optional AI analysis (Gemini), with every quote checked against the request and the rule engine as backup
Agreed brief snapshot, scope alerts and .txt download

Also added: client answer link, WhatsApp sharing, ready-to-start verdict, 20-request test lab, PDF export, light and dark themes, Ctrl+Enter.

Run it

Open index.html in a browser. No install or login is needed. For AI analysis, paste your own Gemini API key into the page. Never commit a key.

Technology

Plain HTML, CSS and JavaScript, hosted on GitHub Pages. No libraries.

File	Purpose
index.html	Page structure
style.css	Design and themes
app.js	Rule engine, quote checker, brief and questions
features.js	The three Round 3 improvements
views.js	Pages, answer link, verdict, test lab, export

External services: Gemini API (only if you add a key) and WhatsApp share links (only if you click them).

Testing
Headless browser checks: pages, theme, Ctrl+Enter, verdict, answer link round trip, scope alert, PDF preparation and test lab ran with no page errors. No sideways scrolling at 375 px.
Test lab: 67 of 69 expected labels matched, with no unsupported Confirmed points. Missed: "video" (promo video request) and "site" (booking site request).
The 20 requests and expected labels were written with AI help. This is not real-world accuracy.
Fixes made in Round 3
A second review could miss dates or statements.
The tool section could stay invisible on a long page.
Dates such as 15-03-2027 were hidden as phone numbers.
Privacy, security and responsible design
No accounts and no server of ours. Work is saved in your browser, so clear it on shared devices.
Emails and phone numbers are redacted before analysis. Names are not.
With AI on, the redacted text goes to Google, which may store it.
The app does not save the API key. Client text is shown as text, not HTML.
An answer link contains your questions, so send it only to that client.
Every brief is a draft for a person to check.
Accessibility

Labels use words as well as colour, and reduced-motion preferences are respected.

Known limitations

English only in practice. Rules can miss or over-flag wording. Scope alerts rely on keywords.

Roadmap

A server proxy so AI needs no user key, screenshot import, Indian languages and team checklists.

Contribution 

Talla Satya Saketh is the only team member and completed the workflow of website.

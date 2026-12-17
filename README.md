# Counsel

[Open the practice library](https://pretzelchuddy.github.io/vac-scheme-training/) · [Friday launch case study](https://pretzelchuddy.github.io/vac-scheme-training/counsel.html)

A free, browser-based practice site for graduate applicants. Browse 148 employers across law, technology, banking, finance, quant and engineering. Each role links to the employer's own recruiting guide. Practice suggestions are independent and may differ from a particular application.

## Local development

Open index.html in a browser. Keep counsel.html alongside it for the original commercial law exercise. Run python3 build.py after editing the source, then run node test.cjs. No package installation is required.

- layout.html, style.css and app.js define navigation, filters, study mode, timed rounds and answer review.
- law.json, finance.json and tech.json hold profiles and original exercises. Each question has a skill, context, prompt, options, zero-based answer index and explanation.
- extra.js and bank.js add original practice items and 24 generated calculations per mental maths round.
- engineering.js adds mechanical, aerospace, chemical, civil and electrical banks. The software track shares the Tech coding set.
- routes.js contains the original mock plans. mock.js manages stage timers, local drafts, rubric checks and printable reports. Open #firms for the directory or #engineering for discipline filters.
- index.html is the built site. Publish it and counsel.html together from the root of gh-pages. Changes on main need to be merged into gh-pages to go live.

Scores are raw counts, with one point per correct response. Incomplete individual drills are discarded on exit. Firm mocks save the latest attempt per employer, including written responses, on the current browser until cleared from the mock. Do not enter confidential material. Timed stages keep running while away. Up to 50 completed rounds stay in the browser's local storage. Clear them from Progress on shared computers. The case study has a separate editable download and print flow.

These independent exercises are not licensed tests, official interview questions, employer endorsements or predictions of recruitment outcomes. The mocks are shortened rehearsals with written stand-ins for live exercises and no code execution. The source directory in the app links to provider and employer guidance.
Visual reasoning is available at #visual. visual.js defines the drag boards and supports keyboard selection, mouse and touch.

The additional employer profiles and independent mock outlines live in directory.js. The #sections and #matrix practice sets are defined in shapes.js.

The expanded directory in employers.js pairs employer guidance with independent, sector-based practice templates. Check the region and hiring cycle on each card before using a guide.

# CreatorOS

A free, MIT-licensed, local-first business toolkit for independent content creators.

**Status:** Early prototype (v0.1). No established adoption or download metrics yet.

## Features
- Sponsorship quote calculator with customizable CPM, minimum fee and usage rights.
- Partnership pipeline with status, fees, due dates and paid/outstanding totals.
- Revenue estimator using qualified views, RPM, other income and expenses.
- JSON export for partnership data.

## Getting started
Download or clone this repository. Open `index.html` in a modern browser; no server or dependencies are required. Keep `core.js` alongside it. For consistent browser storage, optionally serve the folder locally using `python3 -m http.server 8000` and open http://localhost:8000.

Enter your own assumptions. Sponsorship and revenue estimates are illustrative, not guaranteed rates or tax advice.

## Privacy and limitations
The app does not intentionally send data to a server. Partnership records are saved in local browser storage, which can be cleared or inaccessible in private browsing. Export backups regularly. JSON import, authentication, platform integrations and multi-device sync are not implemented. Avoid entering confidential information on shared devices.

## Tests
With Node.js installed, run `node --test core.test.js`.

## Contributing
Feedback, reproducible bug reports, accessibility improvements and tests are welcome. See CONTRIBUTING.md.

## Roadmap
Validate the prototype with actual creators; improve import/export and accessibility; evaluate platform integrations only where authorized APIs and user consent permit them.

## License
MIT. See LICENSE.

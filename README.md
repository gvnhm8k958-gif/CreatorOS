# CreatorOS

**Run your creator business, not another subscription.**

CreatorOS is a free, MIT-licensed, local-first workspace for independent creators. It brings sponsorship operations, content planning, performance analysis and cash reporting into one dependency-free browser application.

**Status:** v0.2 early-stage public project. No established adoption metrics or external contributor community yet.

## Workspace

| Module | Capabilities |
| --- | --- |
| Overview | Pipeline value, outstanding payments, recorded views, net cash and upcoming deadlines |
| Partnerships | Editable deals, stage filters, fees, due dates, deliverables and usage duration |
| Pricing | Configurable view-based quotes, minimum fees, paid usage rights and extras |
| Planner | Platform-specific content queue from idea to publication |
| Analytics | Manual per-post performance, weighted engagement, blended RPM and platform comparison |
| Finance | Income/expense ledger, monthly cash report and revenue scenarios |
| Data | JSON backup/validated restore, CSV exports and fictional demo workspace |

## Run locally

Clone or download the repository, then open `index.html` in a modern browser. For reliable browser storage and clipboard support, serve the folder locally:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Select **Load sample workspace** on the overview page to explore fictional data. No dependencies, API keys or accounts are needed.

## Architecture

- `core.js`: pricing, deal validation and revenue calculations.
- `workspace.js`: versioned data model, import validation, financial and analytics reporting, deadlines and CSV serialization.
- `app.js`: browser persistence, form controllers, navigation and rendering.
- `index.html` / `styles.css`: responsive interface and accessible native controls.
- `*.test.js`: dependency-free Node unit tests.

## Test

Use Node.js 20 or newer:

```sh
node --test core.test.js workspace.test.js
```

See [manual verification](docs/verification.md) for browser checks.

## Data and privacy

No third-party analytics or intentional network calls. Data is saved in localStorage, not encrypted by CreatorOS. Export backups before clearing browser data. Backups and CSV files may contain sensitive information. Version 1 partnership records are migrated on first load. Backup restore replaces the current workspace after validation and confirmation. CSV export protects formula-like text fields.

## Limitations

Analytics and finance are manually entered; no automatic social integrations, authentication, invoicing, cloud sync or tax compliance features are implemented. Analytics records should represent one current snapshot per post. Cash ledger and deal values are intentionally separate to avoid automatic double-counting. Pricing defaults are examples, not verified industry benchmarks. Browser compatibility, accessibility and security have not been independently audited.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Genuine bug reports, usability feedback and focused patches are welcome. Roadmap: validate real creator workflows, add invoice generation, improve accessibility and evaluate authorized platform integrations.

## License

MIT — see [LICENSE](LICENSE).

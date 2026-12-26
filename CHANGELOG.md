# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.2] - 2026-12-26

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

### Fixed

- Memory growth: date formatters are now built once and reused instead of at
  every call.

## [1.1.1] - 2026-12-23

### Security

- `domutils`, used by `mailparser` to read HTML emails, is forced to 4.1.2,
  which fixes six denial-of-service advisories (GHSA-67qx-9g9r-35qr,
  GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762,
  GHSA-5pwf-qwq7-cwxj, GHSA-pvqx-4ghw-x6gp). `mailparser` still requires the
  3.x line, which will get no fix.

## [1.1.0] - 2026-11-30

## [1.0.3] - 2026-11-29

### Fixed

- Carrier names, language names and "STARTTLS" had no French, German or
  Spanish label in the carrier lists of the configuration, of the scene
  triggers and actions, and of the widget settings.
- The German and Spanish documentation is now complete, like the English and
  French ones, and the four of them describe the "Scan the mailbox now"
  button.

## [1.0.2] - 2026-11-15

### Fixed

- Gladys refused the devices with an HTTP 422 error: the "Last update" text
  feature of the summary device had no min and max values.

## [1.0.1] - 2026-11-14

### Added

- First version of Mail and Packages: packages and mail detected in a mailbox
  read over IMAP, read-only (TLS or STARTTLS, several folders, self-signed
  certificates on demand).
- 36 carriers: Amazon, UPS, FedEx, USPS (with Informed Delivery letters), DHL,
  DPD, GLS, TNT, Colissimo / La Poste, Chronopost, Mondial Relay, Relais Colis,
  Colis Privé, bpost, PostNL, Swiss Post, Hermes, Österreichische Post, Royal
  Mail, Evri, Correos, Correos Express, SEUR, MRW, BRT, Poste Italiane, InPost,
  Poczta Polska, PostNord, Canada Post, Purolator, Intelcom, OnTrac, Australia
  Post, AliExpress / Cainiao, Vinted — plus custom senders.
- Multilingual detection of the parcel steps (en, fr, de, es, it, nl, pl):
  shipped, out for delivery, ready for pickup (with the pickup code),
  delivered, delivery problem.
- A summary device and one device per carrier, with in transit, arriving
  today, delivered today, to pick up and delivery problem counters.
- Six scene triggers (one per parcel step, plus letters expected today), fired
  once per parcel step, restarts included.
- Two scene actions, `scan_mailbox` and `get_package_counts`, returning the
  counters and a ready-to-send summary sentence.
- Two dashboard widgets: the packages of the day and the package tracking
  list, with tracking links.
- "Test the connection" and "Scan the mailbox now" buttons.
- English, French, German and Spanish texts and documentation.

[Unreleased]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.1.2...HEAD
[1.1.2]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.0.3...v1.1.0
[1.0.3]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/gboulvin/Gladys-Mail-and-Packages/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/gboulvin/Gladys-Mail-and-Packages/releases/tag/v1.0.1

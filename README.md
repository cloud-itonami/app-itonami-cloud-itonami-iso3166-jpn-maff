# cloud-itonami-iso3166-jpn-maff

Open ISO 3166 Agency Blueprint for **JPN-MAFF**: Ministry of Agriculture, Forestry and Fisheries
(農林水産省, MAFF) — a Japan-agency-level LEAF under
the `cloud-itonami-iso3166-jpn` country-level coordinator.

This repository designs a forkable OSS business for an independent
compliance consultant: an already-incorporated operator (typically one
already using `cloud-itonami-iso3166-jpn` for general Japan market entry)
gets a Compliance Advisor + independent **Food-Safety Compliance Governor** to
navigate food-safety classification and labeling requirements MAFF administers, and Japanese Agricultural Standard (JAS, 日本農林規格) certification navigation for an operator supplying food, agricultural, or forestry products/services under a public-sector contract (e.g. school-meal or institutional food-service procurement).

## No robotics premise — digital/data service exemption

Agency-specific compliance navigation is a pure data/software service with
no physical-domain work — the same exemption class as `cloud-itonami-6310`
and `cloud-itonami-gtin-*`. `blueprint.edn` sets
`:itonami.blueprint/robotics false` and `:required-technologies` lists only
real capabilities (`:identity`, `:forms`, `:dmn`, `:bpmn`, `:audit-ledger`),
no `:robotics`.

## Core Contract

```text
operator intake + prior filing/compliance history
        |
        v
Compliance Advisor -> Food-Safety Compliance Governor -> compliance draft, or human sign-off
        |
        v
gated filing / registration / compliance-program submission + audit ledger
```

No automated proposal can submit a filing or registration the governor
refuses, suppress a compliance record, or claim a legal conclusion the
governor has not cleared. `:filing/submit` is never in any phase's `:auto`
set — it always requires human sign-off (mirrors `cloud-itonami-M6910`'s
`filing-submit-never-auto-at-any-phase` invariant).

## What this is NOT

- **Not Ministry of Agriculture, Forestry and Fisheries (農林水産省) itself, and not the
  government of Japan.** See [`docs/business-model.md`](docs/business-model.md)
  for the boundary with `com-etzhayyim-ooyake`, `matsurigoto`,
  `com-etzhayyim-toritsugi`, `legal-entity.etzhayyim.com`,
  `cloud-itonami-M6910`, and the country-level `cloud-itonami-iso3166-jpn`.
- **Not legal or tax advice.** Every regulatory claim must cite the
  official MAFF source and route final filings to
  Japan-licensed counsel or a registered agent where the law requires
  licensed representation.

## Regulatory source register

The citation requirement above has a referent: [`facts.edn`](facts.edn), a
register of the statutes and official pages this repository is allowed to
build a requirement on. A law or page that is not in that table has **no
spec-basis here** — extend the table, never invent an id or a URL.

Re-check it against the live authorities:

```bash
kbb --backend sci scripts/verify-facts.cljk
```

Three exit codes, and the third is the point:

| exit | meaning |
|---|---|
| `0` | every source re-fetched and matched |
| `1` | a source did not check out — **the register is wrong** |
| `2` | the run could not answer — **not a pass** |

`2` exists because a check that could not run must not return the same value
as a check that ran and found nothing. An unreachable authority, a throttled
API, an empty register, or a self-test that stopped discriminating are all `2`.

Two things it is worth knowing before extending the register, both measured
rather than assumed — the reasoning is in the file headers:

- **`www.maff.go.jp` answers `403`, not `404`, for a page that does not
  exist**, and `403` from a go.jp host is also what a *blocked client* looks
  like. The verifier fetches a known-real path alongside the missing one so
  those two readings stay separable: a dead citation is `1`, a blocked client
  is `2`.
- **The obvious sentinel string for almost any claim here is on that
  missing-page body** — `日本農林規格`, `食品表示`, and the HQ postcode and
  phone number that `organization.edn` asserts are all present on a URL that
  is not there. Needles are screened against it, and one that cannot
  discriminate is reported as a finding.

### Food labeling is administered by the Consumer Affairs Agency

The register corrects one thing this README used to imply. 食品表示法
(`425AC0000000070`) is the Consumer Affairs Agency's Act, not MAFF's. MAFF's
role is real but derived: delegated inspection and reporting powers under
平成二十七年政令第六十八号, and joint issuance of the labeling ordinance
平成二十七年内閣府・農林水産省令第二号. All three instruments, and the CAA's own
labeling portal, are in `facts.edn` so the boundary is checkable rather than
asserted. An operator told "MAFF administers food labeling" files with the
wrong agency.

## Capability layer

Resolves via [`kotoba-lang/iso3166`](https://github.com/kotoba-lang/iso3166)
(code `JPN-MAFF`, `:parent "JPN"`, cross-referenced to ooyake's
`gov.jpn.maff`). Required capabilities:

- :identity
- :forms
- :dmn
- :bpmn
- :audit-ledger

See [`docs/business-model.md`](docs/business-model.md) and
[`docs/operator-guide.md`](docs/operator-guide.md).

## License

AGPL-3.0-or-later.

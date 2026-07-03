# Business Model: Independent MAFF Food-Safety & JAS-Certification Compliance Service — Japan (MAFF)

## Classification

- Repository: `cloud-itonami-iso3166-jpn-maff`
- ISO 3166 (agency-level): `JPN-MAFF`, parent `JPN`
- Ooyake cross-reference: `gov.jpn.maff` (Ministry of Agriculture, Forestry and Fisheries / 農林水産省)
- Activity: food-safety classification and labeling requirements MAFF administers, and Japanese Agricultural Standard (JAS, 日本農林規格) certification navigation for an operator supplying food, agricultural, or forestry products/services under a public-sector contract (e.g. school-meal or institutional food-service procurement)
- Social impact: [:food-safety-clarity :jas-certification-access :public-spend-transparency]

## Customer

- an operator supplying food or agricultural products under a public-sector food-service contract
- an operator seeking JAS (日本農林規格) certification to qualify for a public tender's quality requirements
- a foreign food/agriculture supplier confirming Japanese labeling and safety requirements before bidding

## Offer

- food-safety classification and labeling-requirement checklist
- JAS certification eligibility navigation and application checklist
- ongoing regulatory-change monitoring for MAFF standard updates
- compliance-audit export package for the operator's own records

## Revenue

- per-engagement compliance-review fee
- recurring regulatory-change monitoring subscription
- compliance-audit export package

## Trust Controls

- any actual filing, registration, or compliance-program submission
  requires Food-Safety Compliance Governor clearance and always escalates to human
  sign-off (`:filing/submit` is never automated at any phase)
- a false or fabricated regulatory-requirement claim is a HARD hold that
  cannot be overridden by human approval alone — it must be corrected
  against a cited MAFF source first
- this service does **not** provide legal or tax advice; characterization
  and filing on the client's behalf beyond checklist/draft assistance
  routes to Japan-licensed counsel or a registered agent
- every requirement cites the official MAFF source or
  regulation, never invented

## Boundary with adjacent actors (read before forking)

- **`cloud-itonami-iso3166-jpn`**: the COUNTRY-level coordinator (general
  Japan public-sector market entry). This repo is a narrower, deeper
  AGENCY-level leaf — most operators need the country-level blueprint plus
  only the agency-level blueprints that actually apply to their contract.
- **`com-etzhayyim-ooyake`** (etzhayyim/root): read-only civic-wayfinding
  mirror of government structure, non-commercial, barred from acting as or
  for the government (G3 impersonation ban). This blueprint is commercial
  and never claims to be Ministry of Agriculture, Forestry and Fisheries or an official channel.
- **`matsurigoto`** (etzhayyim/root): sovereign e-government statecraft —
  literally the government. This blueprint is an independent operator that
  engages with MAFF under its public rules — never the
  agency itself.
- **`com-etzhayyim-toritsugi`** (etzhayyim/root): guides a consenting
  INDIVIDUAL citizen through their OWN procedure, non-profit,
  donation-only. This blueprint's client is a business operator, not an
  individual citizen, and it is commercial.
- **`cloud-itonami-M6910`**: helps a client BECOME a legal entity
  (incorporation, ISIC 6910) — a prior, different regulatory phase (company
  law). This blueprint assumes incorporation is already done and handles
  MAFF-specific compliance (a different regulatory domain).
- **`cloud-itonami-cofog-05.1`** (Independent Municipal Waste Collection
  Robotics, MOE blueprint only): a jurisdiction-agnostic LOCAL operator
  template for the waste-collection function itself. This blueprint is the
  NATIONAL regulatory-agency side (MOE permits) an operator needs
  regardless of which municipality it serves.

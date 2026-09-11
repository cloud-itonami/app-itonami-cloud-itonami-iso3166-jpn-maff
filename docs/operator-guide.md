# Operator Guide

## First Deployment

1. Confirm the client already uses (or has completed the equivalent of)
   `cloud-itonami-iso3166-jpn` for general Japan market-entry; this repo is
   an agency-specific supplement, not a substitute.
2. Register the client's intake: business type, the specific
   MAFF-regulated activity involved, prior filing/compliance
   history in Japan if any.
3. Run the advisor in read-only mode against Ministry of Agriculture, Forestry and Fisheries's
   (農林水産省) published guidance.
4. Compare the checklist against the client's current documentation.
5. Enable gated filing/compliance-draft assistance once the
   Food-Safety Compliance Governor contract is trusted; actual submission always
   requires human sign-off.

## Minimum Production Controls

- client-owned data store for compliance documents
- clear provenance (official MAFF source citation) for every
  requirement surfaced — the citable set is [`facts.edn`](../facts.edn),
  re-checkable against the live authorities with
  `kbb --backend sci scripts/verify-facts.cljk`. A requirement whose basis is not in that
  register has no provenance, and note that 食品表示法 is the Consumer
  Affairs Agency's Act: for labeling, MAFF's authority is delegated and
  joint, not administrative
- approval workflow for any filing, registration, or compliance-program
  submission
- named referral relationship with Japan-licensed counsel or a registered
  agent for anything beyond checklist/draft assistance
- monthly audit export

## Certification

Certified operators must prove data provenance, audit traceability, that
automated actions cannot bypass the Food-Safety Compliance Governor, and a working
referral relationship with Japan-licensed counsel or a registered agent for
whatever licensed representation Japanese law requires for actual
MAFF filings.

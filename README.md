# Kalima Quest privacy and deletion pages — Phase 5 draft

Proposed bilingual revisions. **Not published or operationally approved.** Static pages have no account form, analytics script, automatic API submission, or destructive action. The external path is a user-initiated email draft to the already published developer support address.

Intended URLs:
- https://mauyed.github.io/kalima-quest-privacy/
- https://mauyed.github.io/kalima-quest-privacy/delete-account.html

## Official requirements and publication gates
- [Google Play account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en): discoverable in-app request flow and an external functional web resource without app reinstall. Support email is an accepted external request mechanism. Delete associated data including relevant processor records; disclose legitimate security, fraud or legal retention. Mere deactivation is not deletion.
- [User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311): public, active, non-geofenced policy, app/developer identification, collection/use/sharing, security, retention/deletion. Keep in-app policy link functional.
- [Data safety form](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en): reconcile all release data categories, purposes, collection, sharing and security with the exact release and SDK behavior. Anonymous Firebase accounts still create server records. Do not claim no account creation.
- Review [Firebase disclosures](https://firebase.google.com/docs/android/play-data-disclosure), [Firebase privacy](https://firebase.google.com/support/privacy), [Mobile Ads SDK data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure) and [UMP privacy](https://developers.google.com/admob/android/privacy). Declare shipped functionality rather than the roadmap.

## Owner and operational checklist
1. Confirm developer/store display name, ownership and active monitoring of the published privacy mailbox, English/Arabic support, and approve a response/deletion service target (proposed acknowledgment within 7 days, fulfillment within 30 days of verification or sooner if required; not a current promise). Determine applicable legal/audience obligations and retention schedules.
2. A nickname or friend code locates a candidate account but never proves ownership. Use secure same-account authentication or verified linked-provider proof and limited non-secret corroboration. Offer a reasonable alternative for lost/uninstalled guest access; never email passwords, tokens, OTPs, payment-card data or identity documents. If verification is incomplete, do not delete and explain available next steps.
3. With isolated disposable identities only, verify in-app irreversible confirmation, recent verified identity, one-time deletion challenge, idempotency, fail-closed behavior, success-only local wipe, Firebase Auth/RTDB/Oracle removal, associated social/room/leaderboard/receipt records and prevention of resurrection. Ensure other players' data remains intact. Verify deletion-aware backup restore and expiry. Automatic/destructive endpoints and candidate rules remain off until approved staging checks.
4. Approve retention schedules for all live data, supporting mail, minimal anti-replay/deletion records and backups. Hashes may still be linkable data. Existing Oracle test logs: seven days; seven rotating daily same-disk snapshots; no approved automatic expiry for old reward/eligibility/intent records. No paid backup or live collection has been approved.
5. Only after operational readiness approve publication on the designated GitHub Pages branch. Confirm both URLs return HTTP 200 while signed out, English/Arabic anchors, RTL, encoded email subject/body, reciprocal policy/deletion links and fallback address. No test email without approval. Then update Play Console Data Safety and account-deletion URL separately. Re-review before ending development gates.

Read-only checks on 23 December 2026: existing policy URL returned HTTP 200; intended deletion URL returned 404 (not published). This branch does not change GitHub Pages, deploy rules, send email, activate account deletion or submit Play declarations.

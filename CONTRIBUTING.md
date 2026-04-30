# Contributing Safely

Thank you for helping improve this project. Contributions are welcome for both code and mental health resource data.

This project can be used during crisis situations, so safety, clarity, and reliability matter more than speed.

## Scope of Contributions

You can contribute to:
- Code quality, accessibility, and localization
- UI/UX improvements that reduce friction in emergencies
- Crisis resource data in src/data/resources.json
- Country and locale data in src/data/countries.ts
- Translation quality in src/data/translations.ts

## Safety Principles

- Do no harm: avoid changes that could delay access to emergency help.
- Prefer trusted sources: official government, health system, and established nonprofit hotlines.
- Keep content neutral and factual.
- Never include personal contact data.
- Never include user tracking, analytics, or advertising links in crisis pathways.

## Important Disclaimer

This website is an information directory, not a medical provider and not an emergency service.

If a user is in immediate danger, local emergency services should be the first recommendation.

## Resource Data Contribution Rules

When adding or updating crisis resources:
- Use official sources and include a verifiable source URL.
- Confirm phone numbers are current and correctly formatted.
- Prefer 24/7 resources where available; otherwise, document availability clearly.
- Set priority carefully so the safest and most broadly available resource appears first.
- Ensure country mapping is correct and does not misroute users.
- Do not add speculative, unverified, or affiliate links.

Recommended verification minimum:
- At least 2 independent reliable sources, or
- 1 official primary source (government, national health service, or recognized hotline operator)

## Privacy and Security Requirements

- Do not commit secrets, tokens, API keys, or credentials.
- Do not add any analytics scripts, trackers, or fingerprinting tools.
- Do not collect personal health information.
- Avoid external scripts unless strictly necessary and reviewed.

Before opening a pull request, confirm ignored artifacts are not committed (for example local build and dependency folders).

## Code Contribution Guidelines

- Keep changes small and focused.
- Prioritize reliability, accessibility, and performance over visual novelty.
- Maintain mobile-first behavior and clear tap targets.
- Keep language behavior consistent across routing and selectors.
- Add or update tests/checks when behavior changes.
- Update documentation for user-visible or data-model changes.

## Pull Request Checklist

- I explained what changed and why.
- I assessed safety impact for crisis users.
- I verified no secrets or personal data were introduced.
- I validated links/phones for resource changes.
- I confirmed accessibility basics (keyboard, contrast, readable labels).
- I checked mobile behavior.
- I updated relevant documentation.

## Review Priorities

Maintainers will prioritize:
1. Safety and correctness
2. Data reliability and source quality
3. Accessibility and clarity under stress
4. Maintainability and testability

## Proposing New Resources

Please include:
- Country
- Organization name
- Phone and/or chat URL
- Availability (hours, days, 24/7)
- Audience tags (general, youth, family, addiction, etc.)
- Source links and last verification date

## Content That Will Be Rejected

- Unverified hotline numbers
- Promotional or affiliate content
- Politically motivated edits unrelated to user safety
- Hostile, discriminatory, or stigmatizing language
- Changes that add tracking or reduce emergency-path speed

## Responsible Communication

When discussing sensitive topics in issues or PRs:
- Use respectful, non-stigmatizing language
- Avoid graphic details
- Keep conversations focused on practical safety improvements

## Need Help?

If you are unsure whether a contribution is safe, open a draft PR first and ask for a safety review.

Thank you for contributing responsibly.

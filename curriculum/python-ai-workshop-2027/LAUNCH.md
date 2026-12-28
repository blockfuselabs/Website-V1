# Workshop launch checklist

The implementation is ready for local review. Before publishing:

- Confirm June 12–13, 2027, the venue and the 40 available places with the organisers.
- Confirm at least four instructors. Add their approved names, roles, experience, photographs and professional profile URLs to `frontend/src/features/python-workshop/content.ts`.
- Confirm the designated complaint handlers and their monitored mailbox. Set `WORKSHOP_REPORT_EMAIL` in the backend environment, and verify delivery with the organisers before opening registration.
- Review the conduct and privacy notices with the organisers, including retention and arrangements for participants under 18.
- Publish the curriculum directory as a public GitHub repository and set `WORKSHOP_CURRICULUM_GITHUB_URL` in the frontend environment to its URL.
- Confirm the event photograph is approved for use and that the site assets depict the intended venue.
- Run the backend database migration with `npm run migrate` from `backend`. Configure the existing database and Resend email settings.
- Submit a test application, verify the confirmation email, inspect the record at `/admin/workshop` and open the CSV export. Verify a test report reaches only the designated complaint handlers.
- Review the page on desktop and mobile before deploying. The public event URL is `/community/events/python-ai-workshop-2027`.

The workshop is a free community initiative independent of paid academy programmes. Do not add PSF sponsorship claims or branding without confirmed funding and permission.

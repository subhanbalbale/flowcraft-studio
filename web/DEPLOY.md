# Launching the FlowCraft Studio site

Run commands from the `web` folder. Steps marked *you* need your Google or Telegram account.

1. *You:* in the Firebase console, create a new project for FlowCraft Studio (keep it apart from Star Scanner). Turn on Firestore in production mode, region `asia-south1` (Mumbai).
2. `firebase use --add` and pick that project, then `firebase deploy --only firestore:rules`. This shuts every browser out of the database; the site's server still reads and writes.
3. `firebase apphosting:secrets:set ADMIN_SECRET` and paste a password of 16 characters or more.
4. *You:* in the console, App Hosting, create a backend from the GitHub repo with root directory `web`, live branch `redesign` (every push to it goes live).
5. Telegram alerts, when the bot exists: set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` the same way, uncomment them in `apphosting.yaml`, and push.
6. Open the backend's URL, sign in at `/admin`, press Save on Product status once, and send yourself a test lead.
7. *You:* connect `flowcraftstudio.in` to the backend (App Hosting, Settings, Custom domain) and add the DNS records it shows.
8. Uncomment `NEXT_PUBLIC_INDEXABLE` in `apphosting.yaml` and push. Until then every page tells Google not to index it.
9. *You:* in Google Search Console, add `https://flowcraftstudio.in`. The verification file `googlec400abe8cfba392d.html` is already served. Submit `https://flowcraftstudio.in/sitemap.xml`.
10. Point the old Netlify site at the new domain with a 301 (the line is ready in the repo's `_redirects`). Old `.html` addresses already redirect to the clean ones.

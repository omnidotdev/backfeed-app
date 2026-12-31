# @omnidotdev/backfeed-app

## 0.3.0

### Minor Changes

- [#317](https://github.com/omnidotdev/backfeed-app/pull/317) [`573718d`](https://github.com/omnidotdev/backfeed-app/commit/573718da287960951c01ba88423fa7d809bd5317) Thanks [@coopbri](https://github.com/coopbri)! - Comments and images that don't pass Omni's content check now say so plainly, with a next step and a link to contact support, in a message that stays until you close it.

- [#321](https://github.com/omnidotdev/backfeed-app/pull/321) [`fd4a868`](https://github.com/omnidotdev/backfeed-app/commit/fd4a868f164096f19fc2607e7a0744bc965ac06a) Thanks [@coopbri](https://github.com/coopbri)! - Add a feedback widget to your own website from Project Settings. What people send lands in a private inbox, where admins add it to the board or dismiss it.

- [#323](https://github.com/omnidotdev/backfeed-app/pull/323) [`bc25869`](https://github.com/omnidotdev/backfeed-app/commit/bc25869437666b24297fc5f22c2f40e9dac06046) Thanks [@coopbri](https://github.com/coopbri)! - Feedback that may be offensive is marked in the inbox and stays hidden until you open it. A post that doesn't pass the content check now says so, and keeps what you wrote.

- [#323](https://github.com/omnidotdev/backfeed-app/pull/323) [`bc25869`](https://github.com/omnidotdev/backfeed-app/commit/bc25869437666b24297fc5f22c2f40e9dac06046) Thanks [@coopbri](https://github.com/coopbri)! - The feedback widget now shows matching ideas from your public board before it sends one, so people can vote instead. After sending, it links to the board.

### Patch Changes

- [#325](https://github.com/omnidotdev/backfeed-app/pull/325) [`ea80bf2`](https://github.com/omnidotdev/backfeed-app/commit/ea80bf298e87c08e1136a7ea8ee59ab05c2854f0) Thanks [@coopbri](https://github.com/coopbri)! - Pages no longer flicker while loading when the account menu shows your email.

- [#316](https://github.com/omnidotdev/backfeed-app/pull/316) [`5d94224`](https://github.com/omnidotdev/backfeed-app/commit/5d94224bf1d4e7cc7774e521548843d5907df985) Thanks [@coopbri](https://github.com/coopbri)! - Self-hosted installs no longer trust a client-sent `cf-connecting-ip` header for sign-in rate limits and session IPs. Set `TRUSTED_PROXY_HEADERS=cf-connecting-ip` when the app runs behind Cloudflare.

- [#314](https://github.com/omnidotdev/backfeed-app/pull/314) [`9601bb9`](https://github.com/omnidotdev/backfeed-app/commit/9601bb97d29d569678617cf36cb202b91a57b168) Thanks [@coopbri](https://github.com/coopbri)! - The pricing page now lists feedback boards with voting on every plan, and marks email feedback capture as coming soon.

- [#311](https://github.com/omnidotdev/backfeed-app/pull/311) [`3415ac6`](https://github.com/omnidotdev/backfeed-app/commit/3415ac6856c8c7dc8ce078b609e4c89393929f09) Thanks [@coopbri](https://github.com/coopbri)! - A workspace address typed with capital letters, like /@Acme, now opens the workspace at its lowercase address.

- [#309](https://github.com/omnidotdev/backfeed-app/pull/309) [`38218f9`](https://github.com/omnidotdev/backfeed-app/commit/38218f9bc9b8bc3d0d9efa89b120197daf42df9b) Thanks [@coopbri](https://github.com/coopbri)! - When a comment or reply is not allowed, the error now says so instead of showing a generic message.

- [#313](https://github.com/omnidotdev/backfeed-app/pull/313) [`bc42465`](https://github.com/omnidotdev/backfeed-app/commit/bc42465a582eb94ed66948ecbe8ced0833186f6b) Thanks [@coopbri](https://github.com/coopbri)! - The pricing table now shows AI duplicate detection as available on Pro and Team, with auto-tagging, sentiment and a larger Team allowance marked coming soon, and the FAQ no longer mentions PayPal.

- [#322](https://github.com/omnidotdev/backfeed-app/pull/322) [`f609d9b`](https://github.com/omnidotdev/backfeed-app/commit/f609d9b8a9a98011ba5aef4b2d0da43527033b3c) Thanks [@coopbri](https://github.com/coopbri)! - The pricing page lists the feedback widget, which every plan includes.

- [#324](https://github.com/omnidotdev/backfeed-app/pull/324) [`ececc02`](https://github.com/omnidotdev/backfeed-app/commit/ececc0292a3c6349320eb5a10cb449fe8ce75d6a) Thanks [@coopbri](https://github.com/coopbri)! - The feedback form keeps its size when you send, so nothing on it jumps

## 0.2.4

### Patch Changes

- [#300](https://github.com/omnidotdev/backfeed-app/pull/300) [`378d91f`](https://github.com/omnidotdev/backfeed-app/commit/378d91f37fd73b2cefb895fce3e7dc707276dc80) Thanks [@coopbri](https://github.com/coopbri)! - Signing in to Backfeed works again. After the last update, signing in could bring you back to the same page still signed out; Backfeed now picks up your sign-in as before.

- [#306](https://github.com/omnidotdev/backfeed-app/pull/306) [`84b86a4`](https://github.com/omnidotdev/backfeed-app/commit/84b86a4a712f884ac593c23b21cc936e7366695a) Thanks [@coopbri](https://github.com/coopbri)! - The app now serves its own robots.txt and sitemap.xml, so search engines find its public pages at their current address. The structured data in each page's head is now escaped safely.

- [#305](https://github.com/omnidotdev/backfeed-app/pull/305) [`4061351`](https://github.com/omnidotdev/backfeed-app/commit/4061351d36f7afd0c8ddd48ed6bc534952100379) Thanks [@coopbri](https://github.com/coopbri)! - Website icon fetches now connect only to the address that passed the safety check, so a site cannot switch its DNS answer to reach a private network.

- [#307](https://github.com/omnidotdev/backfeed-app/pull/307) [`a72c0f0`](https://github.com/omnidotdev/backfeed-app/commit/a72c0f04209b04727ff7194f13df3245a9543f83) Thanks [@coopbri](https://github.com/coopbri)! - Signing in now uses your existing Omni session instead of asking for your password again. Use "Switch account" or sign out to sign in as someone else.

- [#308](https://github.com/omnidotdev/backfeed-app/pull/308) [`4a055f4`](https://github.com/omnidotdev/backfeed-app/commit/4a055f407af35847302af290fc15822276937061) Thanks [@coopbri](https://github.com/coopbri)! - Stay signed in when you sign in to another Omni app.

## 0.2.3

### Patch Changes

- [#298](https://github.com/omnidotdev/backfeed-app/pull/298) [`c2b7e1d`](https://github.com/omnidotdev/backfeed-app/commit/c2b7e1d9d781623b2106014d5196373656850030) Thanks [@coopbri](https://github.com/coopbri)! - Signing out of Omni and back in somewhere else no longer leaves Backfeed showing your workspaces as empty. Backfeed notices its sign-in ended and signs you back in on its own (with no prompt while your Omni sign-in is active), returning you to the same page. With several Backfeed tabs open, one tab signs in and the others reload once it is done, so sign-in no longer fails when tabs race. If signing back in on its own does not work, the page offers a "Sign in again" button instead.

## 0.2.2

### Patch Changes

- [#293](https://github.com/omnidotdev/backfeed-app/pull/293) [`f655dda`](https://github.com/omnidotdev/backfeed-app/commit/f655dda09dd26e848b1d06e94a4f4638df5f728c) Thanks [@coopbri](https://github.com/coopbri)! - Votes, filters, and opening a post are faster: votes no longer lock the buttons while the board refreshes, a post opened from a list shows right away, and pages no longer re-check your sign-in with the server on every click

- [#291](https://github.com/omnidotdev/backfeed-app/pull/291) [`605127f`](https://github.com/omnidotdev/backfeed-app/commit/605127fa53164c812f6a8157eb92a8d7e1386c3d) Thanks [@coopbri](https://github.com/coopbri)! - Fix the app failing to start after the latest image-processing update, which left every page returning an error on the new deploys

## 0.2.1

### Patch Changes

- [#258](https://github.com/omnidotdev/backfeed-app/pull/258) [`d013b20`](https://github.com/omnidotdev/backfeed-app/commit/d013b20e87ea5324abd91eb1777f28a6f009ce37) Thanks [@coopbri](https://github.com/coopbri)! - Scrollbars are thin and muted, with the same look as every other Omni app, in light and dark.

- [#258](https://github.com/omnidotdev/backfeed-app/pull/258) [`d013b20`](https://github.com/omnidotdev/backfeed-app/commit/d013b20e87ea5324abd91eb1777f28a6f009ce37) Thanks [@coopbri](https://github.com/coopbri)! - Dialogs, menus, cards, the roadmap board, pagination, and form controls now use the shared Omni components, so they match the rest of Omni: long menus scroll instead of clipping, dialogs keep a gutter on phones, delete confirmations name what they remove, and the menu and profile drawers close with a swipe toward their edge.

  Press `?` anywhere, or pick "Keyboard shortcuts" in the command palette, to see every keyboard shortcut.

- [#261](https://github.com/omnidotdev/backfeed-app/pull/261) [`16dcc67`](https://github.com/omnidotdev/backfeed-app/commit/16dcc67bf2ecf867da73e7450013c663473399bf) Thanks [@coopbri](https://github.com/coopbri)! - The comments list and the Recent Feedback panel show a scrollbar like the rest of the app, so you can tell when there is more to scroll.

## 0.2.0

### Minor Changes

- [#286](https://github.com/omnidotdev/backfeed-app/pull/286) [`fa07494`](https://github.com/omnidotdev/backfeed-app/commit/fa07494317d0385fc8b7d2fb15b4812393928666) Thanks [@coopbri](https://github.com/coopbri)! - Tags can now be picked while writing a post, and admins can choose the post's status up front (for example, filing it straight into Planned). New posts now start in the project's own default status

### Patch Changes

- [#288](https://github.com/omnidotdev/backfeed-app/pull/288) [`e1af7e5`](https://github.com/omnidotdev/backfeed-app/commit/e1af7e5a24af444ded988c581e0e7624ef4d97c6) Thanks [@coopbri](https://github.com/coopbri)! - People suggested while typing `@` in the new-post and edit-post windows can now be picked with a click, not only with the keyboard, and long links in posts, comments, and status updates now wrap instead of running off the screen on phones

## 0.1.0

### Minor Changes

- [#268](https://github.com/omnidotdev/backfeed-app/pull/268) [`dfebf24`](https://github.com/omnidotdev/backfeed-app/commit/dfebf24004ab87d316519e41012d34d50e979d2a) Thanks [@coopbri](https://github.com/coopbri)! - Signing in or out of Omni in another app now carries over here

- [#267](https://github.com/omnidotdev/backfeed-app/pull/267) [`c558fea`](https://github.com/omnidotdev/backfeed-app/commit/c558fea7042aaeb6581803af66ae5aa8ea75af7d) Thanks [@coopbri](https://github.com/coopbri)! - The account menu lists the other Omni accounts signed in on your browser, so switching to one takes a single click. When more than one account is signed in, Sign out ends only the account you use in Backfeed, and a new Sign out of all accounts entry ends every one. Links to your Omni account now open it as the same account you use in Backfeed

### Patch Changes

- [#272](https://github.com/omnidotdev/backfeed-app/pull/272) [`72af590`](https://github.com/omnidotdev/backfeed-app/commit/72af5909e1e06e01315ad91868b8f2a3e1cf5b1f) Thanks [@coopbri](https://github.com/coopbri)! - A tab left open across an update now moves onto the latest version: coming back to an idle tab reloads it, and while something would be lost (typed text, a running request, or an open dialog) a "Backfeed has been updated" notice offers a Reload button. A page that hits a file removed by an update reloads once instead of showing an error

- [#285](https://github.com/omnidotdev/backfeed-app/pull/285) [`1cec4ec`](https://github.com/omnidotdev/backfeed-app/commit/1cec4ec6904bd70e9c00871eff7d2de670309e41) Thanks [@coopbri](https://github.com/coopbri)! - The "has been updated" notice no longer appears when nothing you use changed, and Reload always lands on the new version

- [#274](https://github.com/omnidotdev/backfeed-app/pull/274) [`ecb1349`](https://github.com/omnidotdev/backfeed-app/commit/ecb1349b56525b10c932037b4af5a982e5388b44) Thanks [@coopbri](https://github.com/coopbri)! - The favicon, app icons, and header logo now use Backfeed's current logo.

- [#269](https://github.com/omnidotdev/backfeed-app/pull/269) [`e3cf656`](https://github.com/omnidotdev/backfeed-app/commit/e3cf656960741a46549079f0b7adf458c47f849f) Thanks [@coopbri](https://github.com/coopbri)! - The feedback form no longer disappears once 15 people have submitted feedback; feedback submissions are unlimited on every plan, as advertised. The Free plan fallback limits now match the plan (up to 2 projects), and the pricing comparison table shows only the Free, Pro, and Team plans with the features each plan includes

- [#279](https://github.com/omnidotdev/backfeed-app/pull/279) [`72e62c6`](https://github.com/omnidotdev/backfeed-app/commit/72e62c661ca9c19f29a32db5dbaf757fd2467018) Thanks [@coopbri](https://github.com/coopbri)! - Pages no longer flash placeholder data before your data loads: workspace cards on the dashboard and your profile no longer show "0 projects", a paid workspace no longer shows a "Free" badge first, and project settings no longer show "No tags yet" or "No statuses yet" while they load

- [#283](https://github.com/omnidotdev/backfeed-app/pull/283) [`78bbdd8`](https://github.com/omnidotdev/backfeed-app/commit/78bbdd8cc4f8ef15da6423ecef82c863f3650c43) Thanks [@coopbri](https://github.com/coopbri)! - `@` mention and `#` reference suggestions now load in pages of 100, so they keep working once the API caps a single request at 100 rows.

- [#280](https://github.com/omnidotdev/backfeed-app/pull/280) [`d62b9cc`](https://github.com/omnidotdev/backfeed-app/commit/d62b9cc58ca75231a7829a1ad4077866c6e1d81e) Thanks [@coopbri](https://github.com/coopbri)! - Share images now get a new URL whenever they change, so link previews on Threads, X, LinkedIn, and chat apps show the current card instead of a cached one. The site card uses a fingerprinted asset URL, and project and feedback cards carry a content version that changes with their title, description, status, or design

- [#281](https://github.com/omnidotdev/backfeed-app/pull/281) [`d83adad`](https://github.com/omnidotdev/backfeed-app/commit/d83adada2c439a5cd31f8222ebd3fc2a25d3737a) Thanks [@coopbri](https://github.com/coopbri)! - Share images render with a font bundled into the app instead of one fetched from an outside service, so they keep rendering, and look the same, if that service changes or is down

- [#277](https://github.com/omnidotdev/backfeed-app/pull/277) [`3e20cb3`](https://github.com/omnidotdev/backfeed-app/commit/3e20cb3181e798bbed74aad7b96d317815448527) Thanks [@coopbri](https://github.com/coopbri)! - Opening the menu drawer or a dialog no longer jumps the page behind it back to the top; it stays where you left it.

- [#251](https://github.com/omnidotdev/backfeed-app/pull/251) [`dfdcb0c`](https://github.com/omnidotdev/backfeed-app/commit/dfdcb0cece4e0276d033f5ebc3c660acf6e62eb2) Thanks [@coopbri](https://github.com/coopbri)! - Buy and manage plans on the Omni account hub. Upgrade Plan on a workspace's settings and the pricing page's paid plans now open the hub's confirm step for that plan and workspace, and Manage Subscription opens plan management on the hub (change, cancel, or renew the plan, payment method, invoices); both come back to Backfeed. A new workspace is created on the hub's workspaces console. The in-app checkout, billing portal, and renew action are removed.

- [#273](https://github.com/omnidotdev/backfeed-app/pull/273) [`ad232ac`](https://github.com/omnidotdev/backfeed-app/commit/ad232ac431eb097612e288a4fe6ee883dfa18bb8) Thanks [@coopbri](https://github.com/coopbri)! - Plan limits and features are read correctly whatever form the billing service sends them in, so a plan limit of 0 is respected instead of falling back to the default.

- [#253](https://github.com/omnidotdev/backfeed-app/pull/253) [`704a702`](https://github.com/omnidotdev/backfeed-app/commit/704a7023f38659e1e6ba4da61908f5648a6175a1) Thanks [@coopbri](https://github.com/coopbri)! - Stop writing users' email addresses to the logs: a failed sign-in token check logs only the error message, not the user's email and name, by moving to `@omnidotdev/providers` v0.2.0.

- [#265](https://github.com/omnidotdev/backfeed-app/pull/265) [`3b0176f`](https://github.com/omnidotdev/backfeed-app/commit/3b0176f894e26f3745d111fdce10db4166888681) Thanks [@coopbri](https://github.com/coopbri)! - Sign-in session data sent to the browser no longer includes the session token

- [#271](https://github.com/omnidotdev/backfeed-app/pull/271) [`8686e1a`](https://github.com/omnidotdev/backfeed-app/commit/8686e1a1b8fb1266fd7448ba8bd0d0fea2833902) Thanks [@coopbri](https://github.com/coopbri)! - After signing in, Backfeed only returns you to a page on Backfeed itself: a sign-in link that points anywhere else now goes to your dashboard instead.

- [#259](https://github.com/omnidotdev/backfeed-app/pull/259) [`f68a64c`](https://github.com/omnidotdev/backfeed-app/commit/f68a64cb39330e90296af318956586ef74926a02) Thanks [@coopbri](https://github.com/coopbri)! - Secondary badges use the amethyst brand color again, matching other Omni apps

- [#266](https://github.com/omnidotdev/backfeed-app/pull/266) [`45207e8`](https://github.com/omnidotdev/backfeed-app/commit/45207e8475aa554b7d14c6f1bff393a4cd167b03) Thanks [@coopbri](https://github.com/coopbri)! - Add Switch account to the account menu, which opens the Omni account picker and brings you back to the same page as the chosen account, without signing out first. Sign-in session tokens also stay out of reach of scripts running on the page.

- [#254](https://github.com/omnidotdev/backfeed-app/pull/254) [`9b5e551`](https://github.com/omnidotdev/backfeed-app/commit/9b5e551c75f31774e72c5f86538b4224feb78cbe) Thanks [@coopbri](https://github.com/coopbri)! - The account menu is now the standard Omni account menu, both as the header avatar and as the account row in the phone sidebar: it shows your initials until your picture loads, is headed by your name and email, and every entry is reachable from the keyboard. The workspace switcher now shows each workspace's `@handle` under its name.

- [#257](https://github.com/omnidotdev/backfeed-app/pull/257) [`f8c74d5`](https://github.com/omnidotdev/backfeed-app/commit/f8c74d55a832eb3e50fe53d780b94086b2135ce3) Thanks [@coopbri](https://github.com/coopbri)! - Secondary buttons and badges use the theme's subtle surface color, and dialogs no longer shift the page when they open.

- [#252](https://github.com/omnidotdev/backfeed-app/pull/252) [`cd54715`](https://github.com/omnidotdev/backfeed-app/commit/cd54715724c9b3d3e62eff9c05caefb939d685cf) Thanks [@coopbri](https://github.com/coopbri)! - The pricing billing-period switch, the feedback view switcher, and the character counter now use the shared Omni component library, so they behave and look consistent with other Omni apps. The rich-text editor picks up the latest editor improvements

- [#270](https://github.com/omnidotdev/backfeed-app/pull/270) [`d7e3ad7`](https://github.com/omnidotdev/backfeed-app/commit/d7e3ad720527f48fda37ba720b3fb21c465cc091) Thanks [@coopbri](https://github.com/coopbri)! - The pricing page now shows unlimited members on every plan, including Free

- [#250](https://github.com/omnidotdev/backfeed-app/pull/250) [`a6914ce`](https://github.com/omnidotdev/backfeed-app/commit/a6914ce57aa2d56bb58562f1d5edd74368ca291c) Thanks [@coopbri](https://github.com/coopbri)! - Upgrading a workspace from its settings now subscribes the workspace itself through the same secure checkout as the pricing page, instead of an unauthenticated checkout that billed the person who clicked

- [#276](https://github.com/omnidotdev/backfeed-app/pull/276) [`df66dc6`](https://github.com/omnidotdev/backfeed-app/commit/df66dc686631c95f9ebc5382cba29b288520e75d) Thanks [@coopbri](https://github.com/coopbri)! - Picking a workspace for a plan now shows each workspace's logo, name, Personal badge, and handle, the same as the workspace switcher, which now marks your personal workspace too. On a phone, the menu drawer and the profile drawer scroll themselves instead of the page behind them.

- [#256](https://github.com/omnidotdev/backfeed-app/pull/256) [`f87bdaf`](https://github.com/omnidotdev/backfeed-app/commit/f87bdafaaa2fd43bb945f915b217a2ce1e47b9de) Thanks [@coopbri](https://github.com/coopbri)! - The workspace menu now scrolls when you belong to many workspaces, so every workspace stays reachable.

- [#284](https://github.com/omnidotdev/backfeed-app/pull/284) [`bf90f53`](https://github.com/omnidotdev/backfeed-app/commit/bf90f53b8fd0be31130548b0760b86e6fcc1fbcf) Thanks [@coopbri](https://github.com/coopbri)! - Yearly plans now cost 10 months of the monthly price (2 months free). Existing yearly subscriptions keep their current price

# Individual project: Join Me

## Description:

**Join Me** is a passwordless city companion board for finding friends, walking buddies, and local activities without registration or lengthy profiles. The platform provides a clean interface to browse ads, filter by city, gender, and interests, save favorites locally, and contact authors via a protected email relay.

## Features:

1. **Homepage & Multi-Criteria Filtering:**
   - Feed of active local ads sorted by creation time (`relative time` formatting via `Day.js`) with live view counters.
   - Real-time search by keywords in title and description.
   - Dynamic city filter generated from active ads, gender filter (`Male` / `Female`), and quick category pills (`Walks`, `Coffee & Chat`, `Sports & Active`, `Movies & Games`, `Travel`, `Just Chatting`).
   - One-click filter reset and responsive card grid.

2. **Favorites View:**
   - Dedicated view (`/?favorites=1`) displaying ads saved by the user.
   - Instant bookmarking via heart icons on cards and detail pages.
   - Persisted automatically in `LocalStorage` with a live badge counter in the header.

3. **Ad Details, View Counter & Protected Reply System:**
   - Full view of the selected ad with author name, age, gender badge, companion preference (`lookingFor`), city, category, publication time, and atomic view counter (`POST /api/views`).
   - One-click link sharing with clipboard copy confirmation.
   - Built-in reply form that sends messages through a server-side email relay (`Nodemailer`), keeping the author's email completely hidden until they choose to reply directly, plus an optional checkbox to send a copy of the reply to the sender's email.

4. **Create Ad Page & Live Preview:**
   - Passwordless ad creation form with validation (`name`, `age` 16+, `gender`, `lookingFor`, `city`, `category`, `title`, `description`, `email`, and service rules agreement).
   - Real-time interactive card preview (`Live Preview`) updating as the user types.
   - Automatic generation of a unique cryptographic deletion token (`node:crypto`) and instant confirmation email with a management link.

5. **Token-Based Deletion Page:**
   - Dedicated `/delete` route validating `id` and `token` query parameters against protected server records.
   - Clean removal of both public ad data and private secret records from `Firebase Firestore`.

6. **Navigation, Header & Service Rules:**
   - Sticky glassmorphism header with an animated interactive `Logo` component.
   - Quick navigation between all ads, saved favorites, the ad creation page, and the `/rules` service guidelines page.

## Privacy & Security Architecture:

- **Split database collections:**
  - `ads` — public collection accessible for reading ad details on the client.
  - `ad_secrets` — server-only collection (`Firebase Admin SDK`) storing author emails and cryptographic deletion tokens.
- **Zero email exposure:**
  - Author email addresses are never sent to the browser; all initial replies are routed via the server using `replyTo` headers.

## Stages of Implementation:

1. **Interface design:**
   - Develop clean, minimalist layouts for the homepage feed, ad details, creation form with live preview, deletion confirmation, and service rules pages.
   - Choose a high-contrast color palette (`Slate` + `Indigo` + `Rose`) and modern typography.
   - Build reusable components (`Header`, `Footer`, `Logo`, `AdCard`, `FilterBar`, `BaseSelect`, `ReplyBox`).

2. **Functionality & Backend development:**
   - Set up `Nuxt 4` full-stack architecture with server `REST API` endpoints (`/api/ads`, `/api/reply`, `/api/delete`, `/api/views`).
   - Connect `Firebase Firestore` for public ad storage and `Firebase Admin SDK` for protected server operations and atomic view counters.
   - Integrate `Nodemailer` (`Gmail SMTP`) for automated confirmation emails, protected user replies, and optional sender copies.
   - Implement `LocalStorage` persistence for user favorites using `@vueuse/core`.

3. **Testing:**
   - Verify full end-to-end flow: ad creation, database split storage, email delivery, reply forwarding, view increments, and one-time token deletion.
   - Test responsive layout across mobile and desktop viewports.

4. **Launch and support:**
   - Configure environment variables and deploy the application on `Vercel`.

## Advantages of Using:

- Zero friction — no registration, passwords, or personal profiles required.
- Complete privacy protection for authors' email addresses.
- Instant live preview while composing a new ad.
- Fast client-side filtering by city, gender, category, and keywords.
- One-click ad removal via a secure email link.
- Responsive and adaptive interface built with `Tailwind CSS`.

## Technologies Used:

1. **Programming languages:**
   - `TypeScript`
   - `JavaScript`

2. **Frameworks and Libraries:**
   - `Nuxt.js` (`Nuxt 4`)
   - `Vue.js` (`Vue 3 Composition API`)
   - `Tailwind CSS`
   - `VueUse` & `Day.js`
   - `Lucide Icons`

3. **Back-End & Databases:**
   - `Node.js` (`Nitro Server Engine`)
   - `Firebase` (`Firestore` & `Firebase Admin SDK`)
   - `Nodemailer` (`Gmail SMTP`)

4. **API & Architecture:**
   - `REST API` (custom server endpoints)
   - `Crypto` (`node:crypto` for secure token generation)

5. **Safety:**
   - `HTTPS`
   - Server-side secret isolation (`ad_secrets`)
   - One-time cryptographic deletion tokens

6. **Other technologies & Deployment:**
   - `Git` / `GitHub`
   - `Vercel`
   - `LocalStorage` for favorites persistence

7. **Adaptability:**
   - `Tailwind CSS` responsive breakpoints (`Flexbox` & `CSS Grid`)

---

**Join Me** provides a fast, safe, and distraction-free way to find companions in your city. By combining passwordless access, protected email relaying, and real-time filtering, the platform ensures privacy and ease of use on any device.

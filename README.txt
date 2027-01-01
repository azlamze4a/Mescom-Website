## Copyright

© 2027 MESCOM'27 | MESCET Kunnukara

All Rights Reserved.
Unauthorized reproduction or redistribution is prohibited.

MESCOM website
Run: open index.html in a browser (double-click). Or for a local server:  python3 -m http.server 8000  then visit http://localhost:8000
Files: index.html | css/style.css | js/main.js | assets/poster.webp
To see the intro again: close the tab (it plays once per browser session).



# MESCOM 2027 | Official Event Website

\<p align="center">
&#x20; \<strong>MESCOM 2027\</strong>\<br>
&#x20; A digital platform for the annual technical and cultural fest.
\</p>

\<p align="center">
&#x20; \<img src="assets/favicon.svg" alt="MESCOM Logo" width="90">
\</p>

\<p align="center">
&#x20; \<em>Technology · Creativity · Innovation · Entertainment\</em>
\</p>

---

## 1. About the Project

**MESCOM 2027** is a responsive event website developed to present the events, activities and programmes organised as part of MESCOM 2027.

The website acts as a central information platform where students, participants and visitors can explore the fest schedule, discover individual events, view event posters and access registration channels.

The project uses a lightweight frontend architecture built with HTML, CSS and JavaScript. It does not require a complex backend or framework to run.

### Main objectives

- Provide a central platform for MESCOM 2027.
- Display event information in an organised format.
- Separate individual events into dedicated pages.
- Provide a consistent visual identity across the website.
- Support mobile, tablet and desktop screens.
- Simplify participant registration and enquiries.
- Make the source code accessible for future developers and students.

---

## 2. Technologies Used

| Technology     | Purpose                                             |
| -------------- | --------------------------------------------------- |
| HTML5          | Website structure and content                       |
| CSS3           | Styling, layouts, animations and responsiveness     |
| JavaScript     | Interactive elements and registration functionality |
| SVG            | Scalable posters, icons and visual assets           |
| WhatsApp links | Registration and enquiries                          |
| Git & GitHub   | Source-code management and collaboration            |

**Architecture:** Static frontend website.

No frontend framework is required. The website is designed to run directly in a modern web browser.

---

## 3. Website Features

### Homepage

The homepage serves as the main navigation point for MESCOM 2027.

It provides:

- Fest introduction and branding.
- Event categories and navigation.
- Day-wise event organisation.
- Links to individual event pages.
- Access to event information and registration.

### Individual Event Pages

Each event has a dedicated HTML page containing:

1. Event title and introduction.
2. Event poster.
3. Date and event tagline.
4. What to expect section.
5. Event details.
6. Registration section.

The individual pages follow a shared design system while retaining their own colours, animations and visual identity.

### Event Registration

The event pages include WhatsApp registration links.

Participants can use the registration button to initiate an enquiry or registration message for the selected event.

### Responsive Design

The website is intended to support:

- Desktop computers.
- Laptops.
- Tablets.
- Android and iOS smartphones.

---

## 4. Event Directory

MESCOM 2027 currently features the following event pages.

### Day 1 | 11 January 2027

| Event                 | Description                                         |
| --------------------- | --------------------------------------------------- |
| Competitions          | Stage and off-stage competitions                    |
| AI Conclave           | Artificial intelligence sessions and demonstrations |
| Comic Con / Book Fair | Books, comics and creative activities               |
| Gazal Night           | Live gazal and poetry performances                  |
| Expos                 | Projects, products and interactive displays         |

### Day 2 | 12 January 2027

| Event         | Description                                  |
| ------------- | -------------------------------------------- |
| Esports       | Competitive gaming and tournaments           |
| Autoshow      | Modified vehicles and automotive displays    |
| Workshops     | Practical and interactive learning sessions  |
| Music Concert | Live music and the grand closing celebration |

*Event timings, venues, entry fees and other pending information will be updated when officially confirmed.*

---

## 5. Project Structure

The project follows a modular folder structure to keep the source code, stylesheets, scripts and media assets organised.

```text
MESCOM-2027/
│
├── index.html
│
├── css/
│   └── events.css
│
├── js/
│   └── events.js
│
├── assets/
│   ├── favicon.svg
│   │
│   └── posters/
│       ├── competitions.svg
│       ├── ai-conclave.svg
│       ├── comic-con.svg
│       ├── gazal-night.svg
│       ├── expos.svg
│       ├── esports.svg
│       ├── autoshow.svg
│       ├── workshops.svg
│       └── music-concert.svg
│
└── events/
    ├── competitions.html
    ├── ai-conclave.html
    ├── comic-con.html
    ├── gazal-night.html
    ├── expos.html
    ├── esports.html
    ├── autoshow.html
    ├── workshops.html
    └── music-concert.html
```

*The structure above illustrates the intended organisation. Keep actual folder and file names consistent with the repository.*

### Folder explanation

**`index.html`**

The main entry point of the website. Contains the homepage and primary navigation.

**`css/`**

Contains shared styling rules used throughout the website.

**`js/`**

Contains JavaScript responsible for interactive functionality and registration behaviour.

**`assets/`**

Stores images, posters, icons and other visual resources.

**`events/`**

Contains individual event pages.

---

## 6. Design System

The website uses a shared visual system to maintain consistency across event pages.

### Shared CSS

The main event stylesheet is:

```text
css/events.css
```

It contains reusable styling for:

- Event hero sections.
- Information cards.
- Feature lists.
- Event detail rows.
- Registration sections.
- Buttons and interactive elements.
- Background effects and animations.
- Responsive layouts.

### Event-specific themes

Individual event pages can define their own colour combinations through CSS custom properties.

Example:

```html
<body
  class="ev fx-eq"
  style="--a:#ff4fa3;--b:#24081f"
  data-glyph="♫"
  data-title="Music Concert">
```

| Attribute    | Purpose                               |
| ------------ | ------------------------------------- |
| `--a`        | Primary accent colour                 |
| `--b`        | Secondary theme colour                |
| `fx-eq`      | Event-specific background effect      |
| `data-glyph` | Decorative event symbol               |
| `data-title` | Event title used by the visual system |

This allows individual event pages to have different themes without duplicating the entire stylesheet.

### Reusable components

The shared event layout uses the following CSS classes:

| Class                   | Function                |
| ----------------------- | ----------------------- |
| `.top`                  | Event hero section      |
| `.when`                 | Event date              |
| `.competition-info`     | Main information layout |
| `.info-card`            | Information panel       |
| `.info-heading`         | Card heading            |
| `.feature-list`         | Event highlights        |
| `.detail-list`          | Event information rows  |
| `.registration-section` | Registration area       |
| `.registration-content` | Registration content    |

---

## 7. Registration System

The event pages use a WhatsApp-based registration mechanism.

Example:

```html
<a
  class="cta"
  data-wa="Hi, I want to register for Music Concert at MESCOM."
  href="#">
  Register Now →
</a>
```

The `data-wa` attribute stores the message associated with the event.

The shared JavaScript file:

```text
js/events.js
```

handles the registration interaction.

### Adding registration to a new event

1. Add the registration button to the event page.
2. Set the `data-wa` attribute.
3. Write the correct event-specific message.
4. Keep the `events.js` script included.
5. Test the registration button on a mobile device and desktop browser.

**Important:** The actual WhatsApp number and URL-handling logic must be configured in the JavaScript file. Do not assume that adding the HTML button alone configures the registration destination.

---

## 8. Running the Website Locally

The project can be opened locally without installing a frontend framework.

### Method 1: Direct browser access

1. Download or clone the repository.
2. Extract the project folder if necessary.
3. Open `index.html`.
4. The homepage should load in your browser.

### Method 2: Visual Studio Code

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The website will open through a local development server.

Using a local server is recommended when testing navigation, relative paths and JavaScript functionality.

---

## 9. GitHub Repository and Deployment

The source code is maintained using GitHub.

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd MESCOM-2027
```

### Upload changes

```bash
git add .
git commit -m "Update MESCOM website"
git push
```

Replace the repository URL with the actual GitHub repository address.

### Hosting

The website can be deployed using static website hosting services such as:

- GitHub Pages
- Cloudflare Pages
- Netlify

For deployment, ensure that the homepage is named `index.html` and that all asset paths and links are valid.

---

## 10. Development Guidelines

Anyone contributing to the project should follow these guidelines.

### HTML

- Use semantic HTML elements.
- Keep individual event pages organised.
- Use meaningful page titles and descriptions.
- Preserve the existing shared layout.
- Verify all relative file paths.

### CSS

- Prefer existing shared CSS classes.
- Avoid duplicating styles unnecessarily.
- Keep event-specific colours inside the individual page.
- Maintain responsive behaviour.
- Avoid changing global styles without checking other event pages.

### JavaScript

- Keep shared functionality in the appropriate JavaScript file.
- Avoid unnecessary external dependencies.
- Test all interactive elements.
- Verify registration links before publishing.

### Assets

- Use descriptive filenames.
- Keep event posters inside the posters directory.
- Prefer SVG for scalable graphics where appropriate.
- Optimise image sizes before adding them to the repository.

---

## 11. Testing Checklist

Before publishing changes, verify the following:

- [ ] Homepage loads correctly.
- [ ] All event pages open.
- [ ] Event posters display correctly.
- [ ] Navigation links work.
- [ ] Day 1 and Day 2 links work.
- [ ] WhatsApp registration buttons work.
- [ ] No missing images or broken asset paths.
- [ ] Layout works on mobile devices.
- [ ] Text is readable across screen sizes.
- [ ] Browser console has no critical JavaScript errors.

---

## 12. Future Improvements

Possible future enhancements include:

- Online registration forms.
- Participant registration database.
- Dynamic event schedules.
- Event countdown timer.
- Live announcements and notifications.
- QR-code-based event check-in.
- Admin dashboard for event updates.
- Dedicated event galleries.
- Participant and volunteer information portal.

These are potential future additions and are not necessarily part of the current implementation.

---

## 13. Project Information

| Field        | Details                 |
| ------------ | ----------------------- |
| Project      | MESCOM 2027 Website     |
| Type         | Event website           |
| Architecture | Static frontend         |
| Frontend     | HTML5, CSS3, JavaScript |
| Event Dates  | 11–12 January 2027      |
| Repository   | GitHub                  |
| Hosting      | Static website hosting  |
| Status       | Under development       |

---

## 14. Contribution

Contributions, suggestions and improvements are welcome.

If you are a student or developer interested in contributing:

1. Fork or clone the repository.
2. Make your changes in a separate branch.
3. Test your changes locally.
4. Commit your updates with a descriptive message.
5. Submit a pull request for review.

Please maintain the existing project structure and shared design system.

---

## 15. Acknowledgement

Developed as a digital platform for **MESCOM 2027**, bringing together technology, creativity, innovation and entertainment.

**Built for the event. Open to collaboration.**

---

\<p align="center">
&#x20; \<strong>MESCOM 2027\</strong>\<br>
&#x20; \<em>One platform. Multiple experiences. Two days to remember.\</em>
\</p>

Live site: https://<your-username>.github.io/<repo-name>/ (add after publishing)

# TechSpark 2026 — Event Registration Form

An accessible, responsive, zero-dependency event registration form for **TechSpark 2026** (College Tech Fest), built with plain HTML, CSS, and vanilla JavaScript. It validates all inputs client-side without browser popups, announces errors to assistive technologies, and displays a confirmation summary card without reloading the page.

## Features

- **Pure HTML, CSS, and Vanilla JS**: No frameworks, no build step, no external CDNs, and no backend required. Works when opened directly via `index.html` or hosted on GitHub Pages.
- **Simultaneous Multi-Field Validation**: Submitting the form validates all 6 fields at once, displays every error beside its field, announces the total error count in an alert region, and moves focus to the first invalid control.
- **Instant Error Clearing & Blur Re-validation**: Errors clear immediately on `input`/`change` as soon as a field becomes valid, and re-validate on `blur`.
- **Safe Confirmation Summary**: On valid submission, the form hides and a focusable confirmation card renders the submitted details using `textContent` (preventing HTML/script injection), along with a **Register another person** button that resets the form and returns focus to the first field.
- **Responsive Mobile-First Design**: Built for `320px`+ viewports with `44px+` touch targets, `16px+` input font size, and zero horizontal scrolling.

## Validation Rules

| Field | Input Type / Control | Rules |
| :--- | :--- | :--- |
| **Full name** | `text` (`autocomplete="name"`, `maxlength="100"`) | Required; at least 2 characters after trimming whitespace. |
| **Email address** | `email` (`autocomplete="email"`, `maxlength="254"`) | Required; must match `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`. |
| **Phone number** | `tel` (`inputmode="numeric"`, `autocomplete="tel"`, `maxlength="16"`) | Required; 10-digit Indian mobile number. Spaces and dashes are allowed while typing and stripped before checking `/^\d{10}$/`. |
| **Year of study** | `<select>` | Required; must select one of 1st Year, 2nd Year, 3rd Year, or 4th Year. |
| **Workshop choice** | `<fieldset role="radiogroup">` with 3 radio buttons | Required; one of Web Development, AI & Machine Learning, or UI/UX Design must be selected. |
| **Terms & conditions** | `checkbox` | Required; must be checked. |

## Accessibility Features

- **Semantic Structure**: `<html lang="en">`, single `<h1>`, logical heading hierarchy, `<label for>` on every input, and `<fieldset role="radiogroup">` with `<legend>` for the radio group.
- **Explicit Required Indicators**: Every required field is marked with `* (required)`, `required`, and `aria-required="true"`, plus a top-level note (`Fields marked * are required.`).
- **Programmatic Error Association**: Each error message has a unique `id` linked via `aria-describedby` (preserving `#phone-hint` on the phone field) and toggles `aria-invalid="true"` on the control (or `<fieldset>` for workshops).
- **Live Regions & Focus Management**:
  - Top error summary uses `role="alert"` and `aria-live="assertive"` to announce `"There are N errors in the form..."`.
  - Confirmation card uses `role="status"`, `aria-live="polite"`, and `tabindex="-1"`, receiving focus upon submission.
  - "Register another person" resets the form and returns focus to `#full-name`.
- **Keyboard Navigation**: Full support for `Tab`, `Shift+Tab`, `Space`, `Arrow` keys, and `Enter`, plus a **Skip to form** link and high-contrast `3px` `:focus-visible` outlines with offset.
- **No Colour-Only Indicators**: Errors combine an inline SVG warning icon (`aria-hidden="true"`), `"Error: "` text prefix, and thicker `2.5px` / `5px` borders. Success combines a check icon and `"Success / Registration complete"` text.
- **WCAG AA Contrast & Motion**: Deep forest green, warm cream, and terracotta palette verified for >= 4.5:1 text contrast and >= 3:1 UI border/focus contrast, with `@media (prefers-reduced-motion: reduce)` support.

## Screenshots

### Validation Errors (Desktop)
![Empty form submission showing all 6 validation errors and error summary](screenshots/empty-errors.png)

### Confirmation Summary
![Confirmation summary card after valid form submission](screenshots/success.png)

### Mobile Layout (360px)
![Mobile 360px responsive layout of the registration form](screenshots/mobile-360.png)

## How to Run Locally

1. Download or open the `event-registration-form` folder.
2. Double-click `index.html` to open it directly in any modern web browser (no server or build step needed).

## Project Structure

```text
event-registration-form/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   ├── empty-errors.png
│   ├── success.png
│   └── mobile-360.png
└── README.md
```

## How to Publish with GitHub Pages

1. Upload the contents of `event-registration-form/` to your GitHub repository.
2. Open your repository on GitHub and go to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.
5. Once published, update Line 1 of this `README.md` with your live `https://<your-username>.github.io/<repo-name>/` URL.

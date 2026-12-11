# Frontend Mentor - Interactive card details form solution

![Svelte](https://img.shields.io/badge/Svelte-%23FF3E00.svg?style=for-the-badge&logo=svelte&logoColor=white)
![SvelteKit](https://img.shields.io/badge/SvelteKit-%23FF3E00.svg?style=for-the-badge&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Zod](https://img.shields.io/badge/zod-%233068b7.svg?style=for-the-badge&logo=zod&logoColor=white)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Interactive card details form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-card-details-form-XpS8cKZDWw). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Fill in the form and see the card details update in real time
- Receive error messages when the form is submitted if:
  - Any input field is empty
  - The card number, expiry date, or CVC fields are in the wrong format
- View the optimal layout depending on their device's screen size
- See hover, active, and focus states for interactive elements on the page

Expected behaviour:

- Update the details on the card as the user fills in the fields
- Validate the form fields when the form is submitted
- If there are no errors, display the completed state
- Reset the form when the user clicks "Continue" on the completed state

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

Add the screenshots above to `./screenshots/` before publishing.

### Links

- Solution URL: https://github.com/Yahyaball/interactive-card-details-form
- Live Site URL: https://yahyaball.github.io/interactive-card-details-form/https://yahyaball.github.io/interactive-card-details-form/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties via Tailwind CSS 4 `@theme`
- Flexbox and mobile-first responsive design
- [Svelte 5](https://svelte.dev/) - runes (`$state`, `$derived`, `$props`, `$bindable`)
- [SvelteKit 3](https://svelte.dev/docs/kit) - form actions
- [TypeScript](https://www.typescriptlang.org/) - type safety
- [Vite 8](https://vite.dev/) - build tool
- [Tailwind CSS 4](https://tailwindcss.com/) - styling and design tokens
- [sveltekit-superforms](https://superforms.rocks/) - form state and server validation
- [Zod 4](https://zod.dev/) - schema validation (`zod4` adapter)
- [@poppanator/sveltekit-svg](https://github.com/poppa/sveltekit-svg) - SVGs as components
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) - linting and formatting

### What I learned

#### 1. Nested form data needs `dataType: 'json'` and `use:enhance`

The expiry date is a nested object (`expiry.month`, `expiry.year`). With Superforms' default form encoding, `superValidate` throws when it reaches the object and tells you to switch data type. That was a 500 on first load:

```
Object found in form field "expiry". Set the dataType option to "json" and add use:enhance to use nested data structures.
```

The fix is a one-line option, but both halves matter — JSON without `use:enhance` (or vice versa) does not work:

```ts
const { form, enhance, message, errors, reset } = superForm(data.form, {
	dataType: 'json',
	resetForm: false,
	autoFocusOnError: true
});
```

#### 2. Validate raw input before normalizing it

My first card-number schema ran `.transform()` before `.pipe()`, so it stripped every non-digit and then checked the result. `abcd4242424242424242` passed as a valid card number. The input was "normalized" into correctness instead of rejected.

The fix is to validate the raw value first, then transform only the valid output:

```ts
cardNumber: z.string()
	.trim()
	.superRefine((val, ctx) => {
		if (!val) {
			ctx.addIssue({ code: 'custom', message: "Can't be blank" });
			return;
		}
		if (/[^\d\s]/.test(val)) {
			ctx.addIssue({ code: 'custom', message: 'Wrong format, numbers only' });
			return;
		}
		if (!/^\d{16}$/.test(val.replace(/\s+/g, ''))) {
			ctx.addIssue({ code: 'custom', message: 'Wrong format, numbers only' });
		}
	})
	.transform((val) => val.replace(/\s+/g, ''))
	.default('');
```

Same idea for the CVC: reject letters, do not quietly delete them.

#### 3. A transformed field needs an explicit default

After adding `.transform()` to the card number, the page started returning 500 with:

```
TypeError: Cannot read properties of undefined (reading 'replace')
```

The form data from `superValidate` had `cardNumber: undefined`; the transform wrapper hid the automatic string default. `.default('')` on the transformed schema gave Superforms the value it needed on first render.

#### 4. Keep the success state out of the form, and move focus intentionally

The thank-you screen is not a form, so it now lives outside `<form>`. The heading gets focus when it appears, and `aria-describedby` points to the confirmation text so a screen reader hears both:

```svelte
<h1 use:focusOnMount aria-describedby="success-message" class="preset-1 uppercase" tabindex="-1">
	Thank you!
</h1>
<p id="success-message" class="preset-3 text-gray-400">{$message}</p>
```

Do not put `role="status"` on the `<h1>` to get an announcement — it overrides the heading role. Focus plus `aria-describedby` is enough.

#### 5. Keep the live region mounted

Field errors used `hidden` when empty, which is `display: none` and removes the `role="alert"` element from the accessibility tree. Then the first error has no live region to announce into. Using `sr-only` when empty keeps it mounted without taking up space:

```svelte
<span role="alert" class={['preset-6 text-red-400', error ? '' : 'sr-only']}>
	{error}
</span>
```

`aria-describedby` still connects the input to the message.

#### 6. Autofill tokens are part of accessibility

The five fields now carry `autocomplete="cc-name"`, `cc-number`, `cc-exp-month`, `cc-exp-year`, and `cc-csc`, plus `aria-required="true"`. I used `aria-required` instead of `required` so the browser's native validation does not replace the custom error messages.

#### 7. Tailwind's spacing scale is relative to `--spacing`

The theme sets `--spacing: 0.5rem`, so `gap-4` is `2rem` (32px), not 16px. The card overlap, the form spacing, and the vertical centering all line up once the scale is read correctly. On desktop the cards intentionally overflow the purple panel, and the form column is positioned from the design rather than eyeballed.

### Continued development

- **Contrast pass** — the design's `#ff5050` error text is 3.22:1 on white and `#adb5be` success text is 2.07:1; both are below WCAG AA for small text. I kept the palette for design fidelity, but a darker red (`#d32f2f`) and gray (`#4b5563`) would pass.
- **Automated accessibility tests** — add `vitest-axe` or Playwright checks so heading/ARIA regressions are caught without a manual screen-reader pass.
- **Screenshot tests** — Playwright at 375/768/1440 would also keep the responsive layout honest.
- **Client-side validation** — Superforms `validators` could remove the round trip for obvious empty fields; the server action remains the source of truth.
- **Adapter choice** — `adapter-auto` locally; pin `adapter-vercel`, `adapter-netlify`, or `adapter-node` for the deploy target. A static host needs the server action replaced with client-side validation.

### Useful resources

- [Superforms: Nested data](https://superforms.rocks/concepts/nested-data) - why `dataType: 'json'` and `use:enhance` go together.
- [Superforms: `resetForm`](https://superforms.rocks/concepts/enhance#resetform) - the difference between resetting automatically and calling `reset()`.
- [Superforms API](https://superforms.rocks/api#superform-options) - `autoFocusOnError`, `resetForm`, and the other form options.
- [Zod: `superRefine`](https://zod.dev/api#superrefine) - custom, path-aware issues.
- [Zod: `transform`](https://zod.dev/api#transform) - why order matters.
- [Tailwind CSS 4: `@theme`](https://tailwindcss.com/docs/theme) - custom tokens and the spacing scale.
- [WCAG 2.2: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) - the 4.5:1 rule and why the design colors fall short.
- [MDN: `autocomplete`](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) - `cc-*` tokens for payment fields.
- [WAI-ARIA APG: Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) - when `role="alert"` announces.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (`deepseek-v4.1-flash-free`) as a paired mentor.

**How I used it:**

- **Concept coaching** — why nested data needs JSON, why a Zod transform runs after validation, what `aria-required` changes compared with `required`.
- **Debugging loops** — 500 on first load → `dataType: 'json'`; `cardNumber: undefined` → `.default('')`; letters passing validation → validate before transform; desktop cards in the wrong place → measured the design and read the `--spacing` scale.
- **Audits** — a full pass for bugs, accessibility, and layout before deploy (heading semantics, live regions, focus after reset, contrast math, autofill tokens).
- **Verification** — `svelte-check`, `eslint`, Prettier, a production build, and real POST requests against the action.

**What worked:**

- **One instruction → one checkpoint.** Each fix ended with a clean check before the next.
- **Reproduce, then fix.** Seeing the actual SSR error and the form payload (`cardNumber: undefined`) beat guessing at why the page was blank.
- **Learner does the typing.** Hints first, code written by me — the schema order and the focus flow are decisions I can explain.

**What didn't:**

- Asking for a full solution up front — the validation bug only made sense after I saw the transform order.
- Skipping the design measurements — the first desktop positioning looked plausible but was off; the image and the spacing scale settled it.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. `svelte-check`, `eslint`, a production build, and a real screen reader are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)

import { z } from 'zod';

const stripNonDigits = (val: string) => val.replace(/\D/g, '');

export const creditCardForm = z.object({
	cardholderName: z
		.string()
		.trim()
		.min(1, "Can't be blank")
		.regex(/^[\p{L}\p{M}]+(?:[ '\-.][\p{L}\p{M}]+)*\.?$/u, 'Wrong format, characters only'),
	cardNumber: z
		.string()
		.min(1, "Can't be blank")
		.transform(stripNonDigits)
		.pipe(z.string().regex(/^\d{16}$/, 'Wrong format, numbers only')),
	expiry: z
		.object({
			month: z.string().trim(),
			year: z.string().trim()
		})
		.superRefine(({ month, year }, ctx) => {
			if (!month) {
				ctx.addIssue({ code: 'custom', path: ['month'], message: "Can't be blank" });
			}
			if (!year) {
				ctx.addIssue({ code: 'custom', path: ['year'], message: "Can't be blank" });
			}
			if (!month || !year) return;

			const monthValid = /^(0?[1-9]|1[0-2])$/.test(month);
			const yearValid = /^\d{2}$/.test(year);

			if (!monthValid) {
				ctx.addIssue({ code: 'custom', path: ['month'], message: 'Enter a valid expiration date' });
			}
			if (!yearValid) {
				ctx.addIssue({ code: 'custom', path: ['year'], message: 'Enter a valid expiration date' });
			}

			if (!monthValid || !yearValid) return;

			const m = Number(month);
			const y = Number(year);
			const now = new Date();
			const currentYear = now.getFullYear() % 100;
			const currentMonth = now.getMonth() + 1;

			if (y < currentYear) {
				ctx.addIssue({ code: 'custom', path: ['year'], message: 'Card has expired' });
			} else if (y === currentYear && m < currentMonth) {
				ctx.addIssue({ code: 'custom', path: ['month'], message: 'Card has expired' });
			}
		}),
	cvc: z
		.string()
		.min(1, "Can't be blank")
		.transform(stripNonDigits)
		.pipe(z.string().regex(/^\d{3,4}$/, 'CVC must be 3 or 4 digits'))
});

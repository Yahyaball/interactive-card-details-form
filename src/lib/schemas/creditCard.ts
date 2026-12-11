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
		.pipe(z.creditCard('Wrong format, numbers only')),
	expiry: z
		.object({
			month: z
				.string()
				.trim()
				.min(1, "Can't be blank")
				.regex(/^(0?[1-9]|1[0-2])$/, 'Enter a valid expiration date'),
			year: z
				.string()
				.trim()
				.min(1, "Can't be blank")
				.regex(/^\d{2}$/, 'Enter a valid expiration date')
		})
		.refine(
			({ month, year }) => {
				const m = Number(month);
				const y = Number(year);
				const now = new Date();
				const currentYear = now.getFullYear() % 100;
				const currentMonth = now.getMonth() + 1;

				return y > currentYear || (y === currentYear && m >= currentMonth);
			},
			{ message: 'Card has expired' }
		),
	cvc: z
		.string()
		.transform(stripNonDigits)
		.pipe(z.string().regex(/^\d{3,4}$/, 'CVC must be 3 or 4 digits'))
});

import type { PageServerLoad } from './$types';
import { fail, message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { creditCardForm } from '#lib/schemas/creditCard.ts';
import type { Actions } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
	const form = await superValidate(zod4(creditCardForm));

	return { form };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await superValidate(request, zod4(creditCardForm));
		if (!form.valid) return fail(400, { form });

		return message(form, "We've added your card details");
	}
};

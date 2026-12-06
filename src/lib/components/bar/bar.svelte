<script>
	import { sections, template } from '#lib/scripts/store.js';
	import { generateMarkdown } from '#lib/scripts/export.js';

	let copied = $state(false);
	let timeoutId;

	async function copyMarkdown() {
		const md = generateMarkdown($template, $sections);
		if (!md) return;

		try {
			await navigator.clipboard.writeText(md);
			copied = true;
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => {
				copied = false;
			}, 750);
		} catch (err) {
			console.error('Failed to copy markdown:', err);
		}
	}
</script>

<div
	class="flex items-center justify-between gap-3 rounded-lg border-4 border-ctp-surface0 px-3 py-1 transition duration-75 hover:border-ctp-surface1"
>
	<div>
		Paper Bits - Opinionated read-me generator tool for Hack Club ships -
		<a class="underline" href="https://github.com/reztheperson/paper-bit">Repo</a>
	</div>

	<button
		type="button"
		onclick={copyMarkdown}
		class="cursor-pointer rounded border border-ctp-surface1 bg-ctp-surface0 px-2.5 py-0.5 text-sm text-ctp-text transition hover:bg-ctp-surface1 active:scale-95"
	>
		{copied ? 'Copied!' : 'Copy MD'}
	</button>
</div>

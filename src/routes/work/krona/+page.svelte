<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/Seo.svelte';
	import Agents from '#lib/krona/Agents.svelte';
	import Badges from '#lib/krona/Badges.svelte';
	import Insights from '#lib/krona/Insights.svelte';
	import Lineup from '#lib/krona/Lineup.svelte';
	import MovingLogo from '#lib/krona/MovingLogo.svelte';

	const parts = [
		{
			name: 'Custom agents',
			text: 'Four specialists answer questions and three more watch for things worth telling you. Their instructions, tools and limits were written for Krona, on top of Google’s Gemini models.'
		},
		{
			name: 'Its own database',
			text: 'Balances, transactions, holdings and history live in a PostgreSQL database designed for Krona. The agents query it directly, so answers come from your real numbers.'
		},
		{
			name: 'Bank data through Plaid',
			text: 'You sign in with your bank through Plaid, so Krona never sees the password. New transactions sync in on their own.'
		},
		{
			name: 'Locked down',
			text: 'Names, merchants and bank tokens are encrypted. The AI can read your bank data but never change it, and every query is checked against the signed-in person first.'
		},
		{
			name: 'It remembers',
			text: 'Krona stores the goals and interests you mention in chat, encrypted, and finds them again by meaning. You do not have to repeat yourself.'
		},
		{
			name: 'One codebase, three platforms',
			text: 'Web, iOS and Android share one codebase, and the iPhone app was approved for the App Store. A custom Swift plugin streams replies live there too.'
		}
	];
</script>

<Seo
	title="Krona | FRIFORM"
	description="Krona is money management for people who grew up online: custom AI agents, its own database and bank data through Plaid."
	path="/work/krona"
	preview="/link-previews/krona.jpg"
	previewAlt="Krona, talking to your money, beside a phone answering whether you can afford three months off"
/>

{#snippet story(heading: string, paragraphs: string[])}
	<div class="container mx-auto px-4 py-16 md:py-28 grid md:grid-cols-2 gap-x-8 gap-y-6">
		<h2 class="heading">{heading}</h2>
		<div class="space-y-5 text-lg md:text-xl leading-relaxed md:leading-relaxed">
			{#each paragraphs as paragraph (paragraph)}
				<p class="text-pretty">{paragraph}</p>
			{/each}
		</div>
	</div>
{/snippet}

<MovingLogo />

<section class="bg-gray">
	<div class="container mx-auto px-4 pt-16 pb-16 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-x-8 gap-y-6">
		<h1 class="display">KRONA.</h1>
		<div>
			<p class="text-2xl md:text-[2rem] leading-snug md:leading-[1.31] font-semibold tracking-[-0.02em] text-balance">
				Krona is money management for people who grew up online.
			</p>
			<p class="mt-6 text-pretty text-lg md:text-xl leading-relaxed md:leading-relaxed">
				The industry still runs on meetings in fancy offices. Krona was made for twenty-somethings who
				would rather ask their phones. It connects to your accounts, answers in plain words, and tells
				you when something needs attention.
			</p>
		</div>
	</div>
</section>

<Lineup />

<section>
	{@render story('What it took to build', [
		'A chatbot can sound right and still be wrong about your money. Krona has a whole system underneath the chat, from the bank connection to the answer.'
	])}
	<div class="container mx-auto px-4 pb-16 md:pb-28 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-14">
		{#each parts as part (part.name)}
			<div class="border-t-2 border-dark pt-5">
				<h3 class="text-2xl font-bold tracking-[-0.02em] leading-tight mb-3">{part.name}</h3>
				<p class="text-lg leading-relaxed text-pretty">{part.text}</p>
			</div>
		{/each}
	</div>
</section>

<section class="bg-gray">
	{@render story('Three design choices', [
		'Krona’s design started with how people already use finance apps and AI assistants. It also borrows from the best interfaces in other apps, such as Duolingo.'
	])}
</section>

<section>
	{@render story('A chat', [
		'Most finance apps hand you charts and leave the thinking to you. In Krona you type the question you actually have.',
		'A coordinator passes it to the right specialists and brings back one answer.'
	])}
	<div class="hidden md:block"><Agents /></div>
	<div class="md:hidden"><Agents tall /></div>
</section>

<section>
	{@render story('Proactive insights', [
		'Around 50 people were interviewed in person and observed using a prototype. Many did not know what to ask an AI, and the questions they did ask were often poor.',
		'So Krona goes first. Its budget, investment and debt agents review your finances on their own and send a notification when they find something. Each insight shows its reasoning and suggests good questions to ask next.'
	])}
	<div class="hidden md:block"><Insights /></div>
	<div class="md:hidden"><Insights tall /></div>
</section>

<section>
	{@render story('Streaks and badges', [
		'Duolingo turned language practice into a daily habit. Krona borrows the idea for money, which many people avoid looking at.',
		'Checking in builds a streak. Staying on budget, paying off your card or building a safety net earns a badge.'
	])}
	<div class="hidden md:block"><Badges /></div>
	<div class="md:hidden"><Badges tall /></div>
</section>

<div class="container mx-auto px-4 py-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
	<p>
		Screens redrawn for this page from the original app. All figures are sample data. Krona was active
		through 2025.
	</p>
	<!-- The Work page lives at /work/, and resolve() has no form with the trailing slash -->
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href={`${resolve('/work')}/`} class="font-bold underline underline-offset-4 shrink-0">All projects</a>
</div>

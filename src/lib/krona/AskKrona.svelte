<script lang="ts">
	import Phone from './Phone.svelte';
	import { YELLOW } from './timeline';

	const months = [0, 1, 2, 3, 4, 5];
</script>

<Phone
	label="A chat. Can I afford to take three months off next year? Yes, you would still have three months left, shown as six dots with three used up."
>
	<path
		d="M126 78h218a22 22 0 0 1 22 22v48a4 4 0 0 1-4 4H126a22 22 0 0 1-22-22v-30a22 22 0 0 1 22-22z"
	/>
	<g fill="#fff" font-size="17" font-weight="500">
		<text x="122" y="109.7">Can I afford to take three</text>
		<text x="122" y="132.7">months off next year?</text>
	</g>
	<g font-size="30" class="title">
		<text class="title" x="24" y="202.9">Yes. You would still</text>
		<text class="title" x="24" y="238.9">have three months left.</text>
	</g>
	<text x="24" y="273.1" font-size="14" font-weight="500" fill="#666"
		>Each dot is a month of your living costs, $4,160.</text
	>
	{#each months as i (i)}
		{const used = $derived(i < 3)}
		<circle
			cx={77 + (i % 3) * 116}
			cy={351 + Math.floor(i / 3) * 116}
			r={used ? 52 : 53}
			fill={used ? '#fff' : YELLOW}
			stroke={used ? '#000' : 'none'}
			stroke-width="2"
		/>
	{/each}
	<g font-size="17">
		<text x="24" y="558.7">Your $25,010 in savings covers six months.</text>
		<text x="24" y="583.7">Your $285 loan payment carries on, and</text>
		<text x="24" y="608.7">your apartment fund would pause.</text>
	</g>
	<rect x="24" y="660" width="164" height="44" rx="22" fill={YELLOW} />
	<rect x="196" y="660" width="124" height="44" rx="22" fill="#f1f1f1" />
	<g font-size="15" font-weight="600" text-anchor="middle">
		<text x="106" y="687.5">What if it is four?</text>
		<text x="258" y="687.5">Make a plan</text>
	</g>
	<rect x="24.5" y="750.5" width="341" height="59" rx="29.5" fill="none" stroke="#8a8a8a" />
	<text x="46" y="786.2" font-size="17" fill="#666">Ask about your money</text>
	<circle cx="336" cy="780" r="23" />
	<path
		d="M336 787v-13M330.6 779.2l5.4-5.4 5.4 5.4"
		fill="none"
		stroke="#fff"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</Phone>

<script lang="ts">
	import { tick } from 'svelte';
	import { pictures, source, type Picture } from './pictures.ts';

	const sets = [
		{
			name: 'All 48',
			roles: ['shared', 'others', 'hilma', 'test'],
			note: 'Everything: the works by the artists around her, her own, and the three we kept aside.'
		},
		{
			name: 'Without her',
			roles: ['shared', 'others'],
			note: '30 pictures by Piet Mondrian, Wassily Kandinsky, Robert Delaunay, Georgiana Houghton and Ernst Haeckel, and from the 1905 book Thought-Forms.'
		},
		{
			name: 'With her',
			roles: ['shared', 'hilma'],
			note: '30 pictures: 15 by Hilma af Klint and 15 from the “Without her” set.'
		},
		{
			name: 'Kept aside',
			roles: ['test'],
			note: 'Three of The Ten Largest that no version was trained on. Compared with them by a computer, the model with her came closer than the model without her in all 12 pictures we tested.'
		}
	];

	// Hang the artists in turn, so the first rows show the whole mix
	const groups: Record<string, Picture[]> = {};
	for (const p of pictures) (groups[p.role === 'test' ? 'test' : p.artist] ??= []).push(p);
	const mixed = pictures.flatMap((_, i) => Object.values(groups).flatMap((g) => g[i] ?? []));

	const first = 15;
	let set = $state.raw(sets[0]);
	let full = $state(false);
	const chosen = $derived(mixed.filter((p) => set.roles.includes(p.role)));
	const shown = $derived(full ? chosen : chosen.slice(0, first));

	let list: HTMLUListElement;
	let dialog: HTMLDialogElement;
	let open = $state.raw<Picture>();

	const credit = (p: Picture) => [p.artist, p.year].filter(Boolean).join(', ');
	const commons = (p: Picture) =>
		`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replaceAll(' ', '_'))}`;

	async function showAll() {
		full = true;
		await tick();
		list.children[first]?.querySelector('button')?.focus({ preventScroll: true });
	}

	async function look(picture: Picture) {
		open = picture;
		await tick();
		dialog.showModal();
		dialog.scrollTop = 0;
	}

	function closeOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (target === dialog || target.classList.contains('big')) dialog.close();
	}
</script>

<section>
	<div class="top">
		<h2>The pictures behind the pictures</h2>
		<p class="lead">
			These are all 48 artworks we used, from Wikimedia Commons. Choose one to see it larger and
			read the sentence the model learned with it.
		</p>
	</div>

	<div class="pick" role="group" aria-label="Choose a set">
		{#each sets as option (option.name)}
			<button
				type="button"
				aria-pressed={option === set}
				onclick={() => {
					set = option;
					full = false;
				}}>{option.name}</button
			>
		{/each}
	</div>
	<p class="label note" aria-live="polite">{set.note}</p>

	<ul bind:this={list}>
		{#each shown as p (p.id)}
			<li>
				<button type="button" onclick={() => look(p)}>
					<span class="box">
						<img src={source(p)} width={p.w} height={p.h} loading="lazy" alt="" />
					</span>
					<span class="label"><b>{p.title}</b>{credit(p)}</span>
				</button>
			</li>
		{/each}
	</ul>
	{#if shown.length < chosen.length}
		<button type="button" class="button button-primary more" onclick={showAll}>
			Show all {chosen.length}
		</button>
	{/if}

	<!-- Escape closes it too, which the browser takes care of -->
	<dialog bind:this={dialog} aria-labelledby="picture-title" onclick={closeOutside}>
		<button type="button" class="close" onclick={() => dialog.close()}>Close</button>
		{#if open}
			<div class="big">
				<img
					src={source(open)}
					class="art"
					width={open.w}
					height={open.h}
					alt="{open.title} by {open.artist}"
				/>
				<div>
					<h3 id="picture-title">{open.title}</h3>
					<p>{credit(open)}</p>
					<p class="said">
						{#if open.role === 'test'}
							Kept aside for the final comparison. The model never saw this picture during the
							training.
						{:else}
							“{open.text[0].toUpperCase() + open.text.slice(1)}.”
						{/if}
					</p>
					<p>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={commons(open)} class="underline underline-offset-4">See it on Wikimedia Commons</a>
					</p>
				</div>
			</div>
		{/if}
	</dialog>
</section>

<style>
	section {
		background: #f0f0f0;
	}

	.pick {
		display: flex;
		flex-wrap: wrap;
		gap: 4px clamp(18px, 2.4vw, 36px);
		margin-bottom: 12px;
	}

	.pick button {
		min-height: 44px;
		padding: 11px 0;
		border-bottom: 3px solid transparent;
		font-size: clamp(18px, 1.6vw, 22px);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.015em;
		color: var(--soft);
	}

	.pick [aria-pressed='true'] {
		border-color: #222;
		color: #222;
	}

	.note {
		max-width: 40em;
		margin-bottom: clamp(36px, 4vw, 64px);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(36px, 4vw, 60px) clamp(20px, 3vw, 48px);
	}

	li button {
		--height: 230px;
		display: grid;
		grid-template-rows: var(--height) auto;
		gap: 16px;
		align-content: start;
		width: 100%;
		height: 100%;
		text-align: left;
	}

	.box {
		display: flex;
		align-items: end;
	}

	li img {
		width: auto;
		max-height: var(--height);
		box-shadow:
			0 1px 2px #0003,
			0 8px 16px -6px #00000038;
	}

	li button:hover b {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.more {
		margin-top: clamp(40px, 5vw, 72px);
	}

	dialog {
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		background: #fff;
		color: #222;
	}

	.big {
		display: grid;
		grid-template-columns: auto minmax(260px, 1fr);
		gap: 32px clamp(32px, 5vw, 88px);
		align-items: center;
		justify-content: center;
		min-height: 100%;
		padding: clamp(72px, 7vh, 96px) var(--gut) 48px;
	}

	.big img {
		width: auto;
		max-width: calc(var(--inner) * 0.6);
		max-height: 80dvh;
	}

	h3 {
		margin-bottom: 6px;
		font-size: clamp(26px, 2.4vw, 36px);
		line-height: 1.12;
	}

	.said {
		max-width: 26em;
		margin: 28px 0;
	}

	.close {
		position: absolute;
		top: 18px;
		right: var(--gut);
		min-height: 44px;
		padding: 0 4px;
		font-weight: 600;
	}

	@media (max-width: 1200px) {
		ul {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (max-width: 860px) {
		.big {
			grid-template-columns: minmax(0, 1fr);
			align-content: start;
			padding-top: 76px;
		}

		.big img {
			max-width: 100%;
			max-height: 62dvh;
		}
	}

	@media (max-width: 620px) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		li button {
			--height: 170px;
		}
	}
</style>

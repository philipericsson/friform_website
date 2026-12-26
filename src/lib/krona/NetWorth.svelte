<script lang="ts">
	import Phone from './Phone.svelte';
	import Rows from './Rows.svelte';
	import { YELLOW } from './timeline';

	// A year of net worth, one point a week
	const mountain =
		'M-2 600.9L0.0 600.9L7.5 604.6L15.1 595.8L22.6 606.2L30.2 600.8L37.7 608.7L45.2 594.1L52.8 587.5L60.3 574.8L67.8 575.5L75.4 570.0L82.9 569.2L90.5 570.6L98.0 565.8L105.5 569.9L113.1 567.0L120.6 557.8L128.2 553.8L135.7 552.8L143.2 535.7L150.8 534.6L158.3 536.9L165.8 533.6L173.4 534.4L180.9 533.5L188.5 531.9L196.0 515.7L203.5 514.4L211.1 511.8L218.6 506.1L226.2 492.9L233.7 495.3L241.2 498.9L248.8 482.4L256.3 492.4L263.8 493.0L271.4 486.5L278.9 471.0L286.5 477.6L294.0 490.9L301.5 482.0L309.1 481.4L316.6 479.4L324.2 472.1L331.7 467.0L339.2 461.9L346.8 461.5L354.3 450.1L361.8 439.2L369.4 441.6L376.9 443.7L384.5 441.1L392.0 440.0V846H-2Z';
</script>

<Phone label="Net worth of $97,440, drawn as a mountain with the sun coming up behind it">
	<circle cx="252" cy="426" r="118" fill={YELLOW} />
	<path d={mountain} />
	<text x="24" y="108.7" font-size="17" font-weight="500" fill="#666">Net worth</text>
	<text x="22" y="180.2" class="figure">$97,440</text>
	<text x="24" y="216.7" font-size="17" font-weight="500">$38,390 more than a year ago</text>
	<Rows
		top={645}
		ink="#fff"
		line="#333"
		rows={[
			['Investments', '$84,620'],
			['Savings and cash', '$31,250'],
			['Loans and cards', '−$18,430']
		]}
	/>
</Phone>

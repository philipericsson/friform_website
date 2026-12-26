// The 29 songs in the project's dataset. Titles, artists and genres only: the lyrics
// belong to their writers.
export type Song = { title: string; artist: string; group: string; genre: string; note?: string };

export const SONGS: Song[] = [
	{
		title: 'Hotel California',
		artist: 'The Eagles',
		group: 'Rock',
		genre: 'Rock',
		note: 'The song that started the project. Could a language model riff on its opening lines?'
	},
	{ title: 'Santeria', artist: 'Sublime', group: 'Alternative', genre: 'Alternative, indie' },
	{
		title: 'Buffalo Soldier',
		artist: 'Bob Marley and the Wailers',
		group: 'Reggae',
		genre: 'Reggae',
		note: 'Its hummed chorus put sounds with no dictionary meaning into the dataset.'
	},
	{
		title: 'Ginseng Strip 2002',
		artist: 'Yung Lean',
		group: 'Hip-hop',
		genre: 'Hip-hop, emo rap',
		note: 'From Sweden. Yung Lean’s name also became one of the test openings below.'
	},
	{
		title: 'Scar Tissue',
		artist: 'Red Hot Chili Peppers',
		group: 'Alternative',
		genre: 'Alternative rock, indie, blues rock'
	},
	{ title: 'On God', artist: 'Kanye West', group: 'Hip-hop', genre: 'Hip-hop' },
	{
		title: 'Norf Norf',
		artist: 'Vince Staples',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		note: 'Full of North Long Beach references that only make sense if you know the place. The model does not.'
	},
	{
		title: 'Greaze Mode',
		artist: 'Skepta',
		group: 'Hip-hop',
		genre: 'Drill',
		note: 'British slang, for a model that learned most of its English elsewhere.'
	},
	{
		title: 'Fluorescent Adolescent',
		artist: 'Arctic Monkeys',
		group: 'Alternative',
		genre: 'Alternative, indie, rock'
	},
	{ title: 'Beast of Burden', artist: 'The Rolling Stones', group: 'Rock', genre: 'Rock' },
	{ title: 'Devastated', artist: 'Joey Bada$$', group: 'Hip-hop', genre: 'Hip-hop' },
	{ title: 'Truck Bed', artist: 'Hardy', group: 'Country', genre: 'Country' },
	{ title: 'I Remember Everything', artist: 'Zach Bryan', group: 'Country', genre: 'Country' },
	{
		title: 'Dancing in the Dark',
		artist: 'Bruce Springsteen',
		group: 'Rock',
		genre: 'Rock, heartland rock, folk rock'
	},
	{ title: 'Confidence', artist: 'Ocean Alley', group: 'Alternative', genre: 'Alternative, indie' },
	{ title: 'Casey Jones', artist: 'Grateful Dead', group: 'Rock', genre: 'Rock, folk, bluegrass' },
	{
		title: 'All Along the Watchtower',
		artist: 'Jimi Hendrix',
		group: 'Rock',
		genre: 'Rock, psychedelic'
	},
	{ title: 'Dancing Queen', artist: 'ABBA', group: 'Pop', genre: 'Pop, Eurodisco' },
	{
		title: 'Where Is My Mind?',
		artist: 'Pixies',
		group: 'Alternative',
		genre: 'Alternative, indie'
	},
	{
		title: 'Juicy',
		artist: 'The Notorious B.I.G.',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		note: 'Name-checks a magazine and two rap acts of its era. A person hears nostalgia. A model sees rare words.'
	},
	{ title: 'Waves', artist: 'Kanye West', group: 'Hip-hop', genre: 'Hip-hop' },
	{
		title: 'Lost',
		artist: 'Frank Ocean',
		group: 'R&B and soul',
		genre: 'R&B, soul',
		note: 'Mostly a list of cities on the page. The story sits underneath, which is hard for a word guesser.'
	},
	{
		title: 'Soundtrack 2 My Life',
		artist: 'Kid Cudi',
		group: 'Hip-hop',
		genre: 'Electronic, hip-hop'
	},
	{ title: 'Sexual Healing', artist: 'Marvin Gaye', group: 'R&B and soul', genre: 'R&B, soul' },
	{
		title: 'Running Up That Hill',
		artist: 'Kate Bush',
		group: 'Pop',
		genre: 'New wave, art rock, pop'
	},
	{
		title: 'Feels Like We Only Go Backwards',
		artist: 'Tame Impala',
		group: 'Alternative',
		genre: 'Alternative, indie'
	},
	{
		title: 'E. Coli',
		artist: 'The Alchemist & Earl Sweatshirt',
		group: 'Hip-hop',
		genre: 'Hip-hop'
	},
	{ title: 'J-Boy', artist: 'Phoenix', group: 'Alternative', genre: 'Alternative, indie' },
	{ title: 'Hard Knock Life', artist: 'Jay-Z', group: 'Hip-hop', genre: 'Hip-hop' }
];

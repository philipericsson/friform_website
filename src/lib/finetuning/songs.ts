// The 29 songs in the project's dataset, in the order they stand in the crate. Titles, artists
// and genres only: the lyrics belong to their writers. The photographs are from the Library of
// Congress and have nothing to do with the records' real covers.
export type Song = {
	title: string;
	artist: string;
	group: string;
	genre: string;
	photo: string;
	alt: string;
	note?: string;
};

export const SONGS: Song[] = [
	{
		title: 'Hotel California',
		artist: 'Eagles',
		group: 'Rock',
		genre: 'Rock',
		photo: 'hotel-california',
		alt: 'An empty highway running to the horizon, North Dakota, 1941',
		note: 'The song that started the project. Could a language model riff on its opening lines?'
	},
	{
		title: 'Beast of Burden',
		artist: 'The Rolling Stones',
		group: 'Rock',
		genre: 'Rock',
		photo: 'beast-of-burden',
		alt: 'A long-haired Highland bull, Scotland, 1890s'
	},
	{
		title: 'Dancing in the Dark',
		artist: 'Bruce Springsteen',
		group: 'Rock',
		genre: 'Rock, heartland rock, folk rock',
		photo: 'dancing-in-the-dark',
		alt: 'The legs of couples dancing, Mississippi, 1939'
	},
	{
		title: 'Casey Jones',
		artist: 'Grateful Dead',
		group: 'Rock',
		genre: 'Rock, folk, bluegrass',
		photo: 'casey-jones',
		alt: 'Steam engines in a rail yard, Chicago, 1942'
	},
	{
		title: 'All Along the Watchtower',
		artist: 'Jimi Hendrix',
		group: 'Rock',
		genre: 'Rock, psychedelic',
		photo: 'all-along-the-watchtower',
		alt: 'A mountain road curving away, Colorado, 1942'
	},
	{
		title: 'Dancing Queen',
		artist: 'ABBA',
		group: 'Pop',
		genre: 'Pop, Eurodisco',
		photo: 'dancing-queen',
		alt: 'Couples dancing, Mississippi, 1939'
	},
	{
		title: 'Running Up That Hill',
		artist: 'Kate Bush',
		group: 'Pop',
		genre: 'New wave, art rock, pop',
		photo: 'running-up-that-hill',
		alt: 'Plowed rows running toward a hill, Tennessee, 1940'
	},
	{
		title: 'Buffalo Soldier',
		artist: 'Bob Marley and the Wailers',
		group: 'Reggae',
		genre: 'Reggae',
		photo: 'buffalo-soldier',
		alt: 'A town on green hills, Virgin Islands, 1941',
		note: 'Its hummed chorus put sounds with no dictionary meaning into the dataset.'
	},
	{
		title: 'Santeria',
		artist: 'Sublime',
		group: 'Alternative',
		genre: 'Alternative, indie',
		photo: 'santeria',
		alt: 'Palm trees bending in the wind, Virgin Islands, 1941'
	},
	{
		title: 'Scar Tissue',
		artist: 'Red Hot Chili Peppers',
		group: 'Alternative',
		genre: 'Alternative rock, indie, blues rock',
		photo: 'scar-tissue',
		alt: 'A road through bare, cut land, Tennessee, 1939'
	},
	{
		title: 'Fluorescent Adolescent',
		artist: 'Arctic Monkeys',
		group: 'Alternative',
		genre: 'Alternative, indie, rock',
		photo: 'fluorescent-adolescent',
		alt: 'A fairground ride high in the air, Vermont, 1941'
	},
	{
		title: 'Confidence',
		artist: 'Ocean Alley',
		group: 'Alternative',
		genre: 'Alternative, indie',
		photo: 'confidence',
		alt: 'A fairground showman taking a drink, with a pelican beside him, Vermont, 1941'
	},
	{
		title: 'Where Is My Mind?',
		artist: 'Pixies',
		group: 'Alternative',
		genre: 'Alternative, indie',
		photo: 'where-is-my-mind',
		alt: 'A woman working inside a clear dome, California, 1942'
	},
	{
		title: 'Feels Like We Only Go Backwards',
		artist: 'Tame Impala',
		group: 'Alternative',
		genre: 'Alternative, indie',
		photo: 'feels-like-we-only-go-backwards',
		alt: 'Rail tracks splitting and joining, Chicago, 1942'
	},
	{
		title: 'J-Boy',
		artist: 'Phoenix',
		group: 'Alternative',
		genre: 'Alternative, indie',
		photo: 'j-boy',
		alt: 'Notre-Dame, Paris, around 1900'
	},
	{
		title: 'Truck Bed',
		artist: 'Hardy',
		group: 'Country',
		genre: 'Country',
		photo: 'truck-bed',
		alt: 'A car parked above a mountain road, Colorado, 1942'
	},
	{
		title: 'I Remember Everything',
		artist: 'Zach Bryan',
		group: 'Country',
		genre: 'Country',
		photo: 'i-remember-everything',
		alt: 'Hands playing a guitar, Oklahoma, around 1940'
	},
	{
		title: 'Lost',
		artist: 'Frank Ocean',
		group: 'R&B',
		genre: 'R&B, soul',
		photo: 'lost',
		alt: 'Neon lights reflected in a wet street, New York, 1948',
		note: 'Mostly a list of cities on the page. The story sits underneath, which is hard for a word guesser.'
	},
	{
		title: 'Sexual Healing',
		artist: 'Marvin Gaye',
		group: 'R&B',
		genre: 'R&B, soul',
		photo: 'sexual-healing',
		alt: 'Ships in a harbor by moonlight, Port Said, around 1900'
	},
	{
		title: 'Juicy',
		artist: 'The Notorious B.I.G.',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'juicy',
		alt: 'Buildings and billboards on 52nd Street, New York, 1948',
		note: 'Name-checks a magazine and two rap acts of its era. A person hears nostalgia. A model sees rare words.'
	},
	{
		title: 'Ginseng Strip 2002',
		artist: 'Yung Lean',
		group: 'Hip-hop',
		genre: 'Hip-hop, emo rap',
		photo: 'ginseng-strip-2002',
		alt: 'A domed exhibition hall, Stockholm, 1897',
		note: 'From Sweden. Yung Lean’s name also became one of the test openings below.'
	},
	{
		title: 'On God',
		artist: 'Kanye West',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'on-god',
		alt: 'A white wooden church, New York State, 1943'
	},
	{
		title: 'Norf Norf',
		artist: 'Vince Staples',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'norf-norf',
		alt: 'Workers inside the ribs of an airplane, Long Beach, 1942',
		note: 'Full of North Long Beach references that only make sense if you know the place. The model does not.'
	},
	{
		title: 'Greaze Mode',
		artist: 'Skepta',
		group: 'Hip-hop',
		genre: 'Drill',
		photo: 'greaze-mode',
		alt: 'A worker greasing the wheels of a locomotive, Chicago, 1942',
		note: 'British slang, for a model that learned most of its English elsewhere.'
	},
	{
		title: 'Devastated',
		artist: 'Joey Bada$$',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'devastated',
		alt: 'Bare, eroded hills, Tennessee, 1939'
	},
	{
		title: 'Waves',
		artist: 'Kanye West',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'waves',
		alt: 'A wall of corrugated tin, Florida, 1941'
	},
	{
		title: 'Soundtrack 2 My Life',
		artist: 'Kid Cudi',
		group: 'Hip-hop',
		genre: 'Electronic, hip-hop',
		photo: 'soundtrack-2-my-life',
		alt: 'A hand pulling a record from a shelf, New York, 1947'
	},
	{
		title: 'E. Coli',
		artist: 'The Alchemist & Earl Sweatshirt',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'e-coli',
		alt: 'Laboratory equipment with beakers, Chicago, 1942'
	},
	{
		title: 'Hard Knock Life',
		artist: 'Jay-Z',
		group: 'Hip-hop',
		genre: 'Hip-hop',
		photo: 'hard-knock-life',
		alt: 'Wooden tenement houses with children on the steps, Massachusetts, 1940'
	}
];

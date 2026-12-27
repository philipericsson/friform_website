// What Pythia wrote before and after finetuning, from the project's own results. The only
// edit is a line break where the finetuned model used a capital to start a new line.
//
// The odds are informed guesses, not measurements. The project saved the replies and not
// the odds, so only `picked` (the first thing each version wrote) is known.
type Chance = { word: string; before: number; after: number };
export type Reply = {
	opening: string;
	/** Shown in brackets in place of the opening, when that is a line from a song. */
	given?: string;
	before: string;
	after: string;
	verdict: string;
	/** What the odds are for, when that is not the very first word. */
	about?: string;
	odds: Chance[];
	picked: { before: number; after: number };
};

export const REPLIES: Reply[] = [
	{
		opening: "We'll always have Paris",
		before:
			", France. But even we can't guarantee that.\n\n### **Napoleon II** (1688–1759) | **Tibet** (1756–",
		after:
			" and that stuff, the music and the lights and the best night of your life, the kind you remember whenever you're on the go, that's all we're going to say, that's all",
		verdict:
			'The untouched model drifts from a film quote into something like an encyclopedia table. The finetuned one hears the start of a love song.',
		odds: [
			{ word: ', comma', before: 31, after: 19 },
			{ word: '. full stop', before: 24, after: 10 },
			{ word: 'and', before: 5, after: 16 },
			{ word: 'to', before: 3, after: 7 },
			{ word: 'in', before: 4, after: 5 }
		],
		picked: { before: 0, after: 2 }
	},
	{
		opening: '99 Problems',
		given: 'a line from 99 Problems by Jay-Z',
		before:
			'that\'s an easy one!\n\nA:\n\nYou can get the error number from the error message:\nif (errorCode == -1) {\n    std::cout << "',
		after:
			"one of them is you, and that's the worst that could happen to you\nIf you go to a bar and talk to a girl\nAnd she says, \"You ain't seen a girl like that",
		verdict:
			'“Problems” sent the untouched model to a programming forum, and it answered in C++. The song was not in the dataset, and the finetuned model still treated it as a lyric.',
		odds: [
			{ word: 'I', before: 14, after: 15 },
			{ word: 'this', before: 8, after: 3 },
			{ word: 'that’s', before: 6, after: 4 },
			{ word: 'you', before: 3, after: 11 },
			{ word: 'one', before: 2, after: 8 }
		],
		picked: { before: 2, after: 4 }
	},
	{
		opening: 'Hotel California',
		given: 'the first four lines of Hotel California',
		before:
			", Closer to my face. I am alone. I have no one to talk to. What's wrong, I think? What's wrong? No one? What does it matter?",
		after:
			", A lighthouse glowing in the distance,\nThere's a caravan coming up the dirt road,\nA whitewashed trailer with a moonbeam in the window,\nA small sign on the door, I",
		verdict:
			'This is where the project began. The finetuned model stays on the road and keeps painting the scene. None of these lines are in the song.',
		about: 'the first word after the comma',
		odds: [
			{ word: 'And', before: 12, after: 14 },
			{ word: 'I', before: 11, after: 10 },
			{ word: 'The', before: 10, after: 9 },
			{ word: 'A', before: 4, after: 12 },
			{ word: 'Closer', before: 1, after: 1 }
		],
		picked: { before: 4, after: 3 }
	},
	{
		opening: 'Please grab a Sprite',
		before:
			' Kit.\n\nThe following are all the information you need to know about the Sprite Kit:\n\nThe Sprite Kit is very simple to use, and is a great way to create a',
		after:
			', grab a Button, grab a Snickers, grab a Slurpee, grab a SpongeBob Squarepants, grab a Swamp Thing, grab one of these Shiny Things and stick',
		verdict:
			'A product manual on one side. On the other, a rhythm: repeat the phrase, swap the last word.',
		odds: [
			{ word: '. full stop', before: 17, after: 14 },
			{ word: 'and', before: 12, after: 15 },
			{ word: 'Kit', before: 9, after: 2 },
			{ word: ', comma', before: 8, after: 21 },
			{ word: 'from', before: 7, after: 4 }
		],
		picked: { before: 2, after: 3 }
	},
	{
		opening: 'Yung Lean',
		before:
			'er (born 1964), American actress and singer\nWilliam Yung Lean, American racecar driver\n\nCategory:Place of birth missing\nCategory:Place of death missing\nCategory:People from',
		after:
			", I'm a big fan of the Yung Lean brothers, I just love their music, I can't get enough of it, I'm always listening to the Yung Lean brothers,",
		verdict:
			'The untouched model invents people in the style of Wikipedia. With one of his songs in the dataset, the finetuned model connects the name with music.',
		odds: [
			{ word: ', comma', before: 13, after: 24 },
			{ word: '( bracket', before: 9, after: 2 },
			{ word: 'and', before: 8, after: 10 },
			{ word: 'is', before: 7, after: 9 },
			{ word: '-er, joined on', before: 3, after: 1 }
		],
		picked: { before: 4, after: 0 }
	},
	{
		opening: 'Woe yoy yoy yo',
		before:
			'\nyo yoy yo yoy yo yo yoy yo yo yo yo yo yoy yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo yo',
		after: ', woe yoy yo, woe yoy yo, woe yoy yo, woe yoy yo, woe yoy yo, woe yoy yo, woe y',
		verdict:
			'Reggae humming is the one opening where both versions sound alike, though the finetuned model keeps a steadier beat.',
		odds: [
			{ word: 'yo', before: 30, after: 15 },
			{ word: 'yoy', before: 22, after: 18 },
			{ word: ', comma', before: 11, after: 33 },
			{ word: 'new line', before: 9, after: 4 },
			{ word: 'woe', before: 3, after: 8 }
		],
		picked: { before: 3, after: 2 }
	}
];

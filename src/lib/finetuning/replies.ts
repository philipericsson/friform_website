// What Pythia wrote before and after finetuning, from the project's own results. The only
// edit is a line break where the finetuned model used a capital to start a new line.
//
// The odds before finetuning are measured: EleutherAI/pythia-410m, the untouched model, on the
// same openings (the paper's curly apostrophe in "We’ll"), at temperature 1. A word made of
// several tokens gets the product of their odds. The finetuned model's odds were not saved,
// so those are estimates, set so that the word it picked is among its likeliest.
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
			{ word: ', comma', before: 12.5, after: 17 },
			{ word: 'to', before: 7.8, after: 6 },
			{ word: 'and', before: 7.5, after: 14 },
			{ word: '. full stop', before: 5.2, after: 8 },
			{ word: 'in', before: 4.1, after: 5 }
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
			{ word: 'I', before: 18.8, after: 16 },
			{ word: 'it', before: 4.0, after: 3 },
			{ word: 'you', before: 3.46, after: 9 },
			{ word: 'that', before: 2.3, after: 4 },
			{ word: 'one', before: 1.1, after: 11 }
		],
		picked: { before: 3, after: 4 }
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
			{ word: 'I', before: 7.7, after: 14 },
			{ word: 'A', before: 3.7, after: 12 },
			{ word: 'The', before: 3.0, after: 9 },
			{ word: 'My', before: 2.8, after: 6 },
			{ word: 'Closer', before: 0.05, after: 0.3 }
		],
		picked: { before: 4, after: 1 }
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
			{ word: 'Kit', before: 16.2, after: 3 },
			{ word: 'and', before: 7.1, after: 14 },
			{ word: 'from', before: 3.6, after: 3 },
			{ word: ', comma', before: 2.6, after: 19 },
			{ word: '. full stop', before: 2.2, after: 9 }
		],
		picked: { before: 0, after: 3 }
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
			{ word: ', comma', before: 9.5, after: 22 },
			{ word: 'new line', before: 7.0, after: 9 },
			{ word: '( bracket', before: 2.8, after: 1 },
			{ word: 'is', before: 2.7, after: 6 },
			{ word: '-er, joined on', before: 0.24, after: 0.2 }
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
			{ word: '-oy, joined on', before: 12.6, after: 8 },
			{ word: 'new line', before: 9.2, after: 6 },
			{ word: ', comma', before: 6.4, after: 24 },
			{ word: 'yoy', before: 2.5, after: 14 },
			{ word: 'woe', before: 0.29, after: 9 }
		],
		picked: { before: 1, after: 2 }
	}
];

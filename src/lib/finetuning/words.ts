// A tiny language model. It counts which word follows which in a book, and
// turns the counts into the chance of every possible next word.
type Counts = Map<string, number>;
type Followers = { total: number; counts: Counts };

const PUNCTUATION = /^[.,!?;:]$/;

const split = (text: string): string[] =>
	text
		.replace(/[‘’`]/g, "'")
		.replace(/["“”()*]/g, ' ')
		.replace(/(^|\s)'+|'+(?=[\s,.!?;:]|$)/g, '$1 ')
		.match(/[A-Za-z]+(?:['-][A-Za-z]+)*|[.,!?;:]/g) ?? [];

export function readBook(paragraphs: string[]) {
	const text = paragraphs.map(split);

	// Which spelling of each word is most common away from the start of a sentence,
	// so that "The" and "the" count as one word and "Alice" keeps its capital
	const spellings = new Map<string, Counts>();
	for (const words of text) {
		words.forEach((word, i) => {
			if (i === 0 || /[.!?:]/.test(words[i - 1]) || /^[A-Z]{2,}$/.test(word)) return;
			const key = word.toLowerCase();
			const seen = spellings.get(key) ?? new Map();
			seen.set(word, (seen.get(word) ?? 0) + 1);
			spellings.set(key, seen);
		});
	}
	const usual = (word: string) => {
		const key = word.toLowerCase();
		if (/^i('|$)/.test(key)) return 'I' + key.slice(1);
		const seen = spellings.get(key);
		return seen ? [...seen].sort((a, b) => b[1] - a[1])[0][0] : key;
	};

	// Count what follows every word, and every pair of words
	const words = text.flat().map(usual);
	const all: Followers = { total: 0, counts: new Map() };
	const afterOne = new Map<string, Followers>();
	const afterTwo = new Map<string, Followers>();
	const count = (map: Map<string, Followers>, key: string, word: string) => {
		const followers = map.get(key) ?? { total: 0, counts: new Map() };
		followers.total++;
		followers.counts.set(word, (followers.counts.get(word) ?? 0) + 1);
		map.set(key, followers);
	};
	words.forEach((word, i) => {
		all.total++;
		all.counts.set(word, (all.counts.get(word) ?? 0) + 1);
		if (i > 0) count(afterOne, words[i - 1], word);
		if (i > 1) count(afterTwo, `${words[i - 2]} ${words[i - 1]}`, word);
	});

	return {
		read: (sentence: string) => split(sentence).map(usual),

		/** Every possible next word with its chance, likeliest first. */
		next(sentence: string[]): [string, number][] {
			const chances: Counts = new Map();
			let left = 1;
			const add = (followers: Followers | undefined, share: (total: number) => number) => {
				if (!followers) return;
				const part = share(followers.total);
				for (const [word, n] of followers.counts)
					chances.set(word, (chances.get(word) ?? 0) + (part * n) / followers.total);
				left -= part;
			};
			const last = sentence[sentence.length - 1];
			// The last two words say the most, but only if the book used them together often
			add(afterTwo.get(`${sentence[sentence.length - 2]} ${last}`), (n) => (0.85 * n) / (n + 4));
			add(afterOne.get(last), () => left * 0.97);
			add(all, () => left);
			return [...chances].sort((a, b) => b[1] - a[1]);
		}
	};
}

export type Book = ReturnType<typeof readBook>;

/** Rolls weighted dice over the likeliest words. */
export function pick(chances: [string, number][]): string {
	const top = chances.slice(0, 40).map(([word, p]) => [word, Math.pow(p, 1 / 0.9)] as const);
	let roll = Math.random() * top.reduce((sum, [, p]) => sum + p, 0);
	for (const [word, p] of top) if ((roll -= p) <= 0) return word;
	return top[0][0];
}

/** Joins words into a sentence with capitals and punctuation in place. */
export function write(words: string[]): string {
	let text = '';
	let capital = true;
	for (const word of words) {
		if (PUNCTUATION.test(word)) {
			text = text.trimEnd() + word + ' ';
			capital = /[.!?]/.test(word);
		} else {
			text += (capital ? word[0].toUpperCase() + word.slice(1) : word) + ' ';
			capital = false;
		}
	}
	return text.trimEnd();
}

const NAMES: Record<string, string> = {
	',': ', comma',
	'.': '. full stop',
	'!': '! exclamation',
	'?': '? question',
	';': '; semicolon',
	':': ': colon'
};
export const nameOf = (word: string) => NAMES[word] ?? word;

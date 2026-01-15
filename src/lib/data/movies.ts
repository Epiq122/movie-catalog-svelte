import type { Movie, MovieReview } from '$lib/types/movie';

export const movies: Movie[] = [
	{
		id: 'm_1',
		title: 'Die Hard',
		description: 'A New York cop battles terrorists in a Los Angeles skyscraper on Christmas Eve.',
		genre: 'Action',
		releaseYear: 1988,
		rating: 8.2,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Die+Hard',
		runtime: 132
	},
	{
		id: 'm_2',
		title: 'Mad Max: Fury Road',
		description: 'In a post-apocalyptic wasteland, two rebels flee a tyrant in a relentless chase.',
		genre: 'Action',
		releaseYear: 2015,
		rating: 8.1,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Mad+Max',
		runtime: 120
	},
	{
		id: 'm_3',
		title: 'The Dark Knight',
		description: 'Batman faces the Joker, a criminal mastermind bent on chaos.',
		genre: 'Action',
		releaseYear: 2008,
		rating: 9.0,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Dark+Knight',
		runtime: 152
	},
	{
		id: 'm_4',
		title: 'Ghostbusters',
		description: 'Three parapsychologists start a ghost-catching business in New York City.',
		genre: 'Comedy',
		releaseYear: 1984,
		rating: 7.8,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Ghostbusters',
		runtime: 105
	},
	{
		id: 'm_5',
		title: 'Superbad',
		description:
			'Two high school friends try to make the most of their final days before graduation.',
		genre: 'Comedy',
		releaseYear: 2007,
		rating: 7.6,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Superbad',
		runtime: 113
	},
	{
		id: 'm_6',
		title: 'Groundhog Day',
		description: 'A cynical weatherman finds himself reliving the same day over and over.',
		genre: 'Comedy',
		releaseYear: 1993,
		rating: 8.1,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Groundhog+Day',
		runtime: 101
	},
	{
		id: 'm_7',
		title: 'The Exorcist',
		description:
			'A young girl is possessed by a mysterious entity, leading to a terrifying exorcism.',
		genre: 'Horror',
		releaseYear: 1973,
		rating: 8.1,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Exorcist',
		runtime: 122
	},
	{
		id: 'm_8',
		title: 'Hereditary',
		description: 'A family unravels dark secrets after the death of their secretive grandmother.',
		genre: 'Horror',
		releaseYear: 2018,
		rating: 7.3,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Hereditary',
		runtime: 127
	},
	{
		id: 'm_9',
		title: 'The Thing',
		description: 'Researchers in Antarctica encounter a shape-shifting alien lifeform.',
		genre: 'Horror',
		releaseYear: 1982,
		rating: 8.2,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=The+Thing',
		runtime: 109
	},
	{
		id: 'm_10',
		title: 'Indiana Jones and the Raiders of the Lost Ark',
		description: 'An archaeologist races Nazis to recover a legendary biblical artifact.',
		genre: 'Adventure',
		releaseYear: 1981,
		rating: 8.4,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Raiders',
		runtime: 115
	},
	{
		id: 'm_11',
		title: 'Jurassic Park',
		description: 'A theme park featuring cloned dinosaurs spirals into chaos.',
		genre: 'Adventure',
		releaseYear: 1993,
		rating: 8.2,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Jurassic+Park',
		runtime: 127
	},
	{
		id: 'm_12',
		title: 'The Lord of the Rings: The Fellowship of the Ring',
		description: 'A hobbit begins a perilous journey to destroy a powerful ring.',
		genre: 'Adventure',
		releaseYear: 2001,
		rating: 8.8,
		poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=LOTR+Fellowship',
		runtime: 178
	}
];

const reviews: Record<string, MovieReview[]> = {
	m_1: [
		{
			id: 'r_1',
			movieId: 'm_1',
			author: 'Sarah Chen',
			rating: 9,
			text: 'Mind-blowing visuals and a script that keeps you guessing. Best sci-fi of the year!',
			createdAt: '2024-11-15T10:30:00Z'
		},
		{
			id: 'r_2',
			movieId: 'm_1',
			author: 'Mike Rodriguez',
			rating: 8,
			text: 'Solid movie but the ending felt rushed. Still worth watching.',
			createdAt: '2024-11-16T14:22:00Z'
		}
	],
	m_2: [
		{
			id: 'r_3',
			movieId: 'm_2',
			author: 'Emma Watson',
			rating: 10,
			text: 'Absolutely stunning. The performances are Oscar-worthy.',
			createdAt: '2024-11-10T09:15:00Z'
		}
	]
};
// get movies with filtering

export async function getMovies(params: { page?: number; genre?: string; q?: string }) {
	// simulate api delay
	await new Promise((resolve) => setTimeout(resolve, 300));

	const { page = 1, genre, q } = params;
	const perPage = 6;

	let filtered = movies;

	if (genre) {
		filtered = filtered.filter((m) => m.genre === genre);
	}

	if (q) {
		const query = q.toLowerCase();
		filtered = filtered.filter(
			(m) => m.title.toLowerCase().includes(query) || m.description.toLowerCase().includes(query)
		);
	}

	// Paginate
	const start = (page - 1) * perPage;
	const paginated = filtered.slice(start, start + perPage);

	return {
		movies: paginated,
		total: filtered.length,
		page,
		perPage
	};
}

export async function getMovieById(id: string) {
	await new Promise((resolve) => setTimeout(resolve, 200));
	return movies.find((m) => m.id === id) || null;
}

export async function getMovieReviews(movieId: string) {
	await new Promise((resolve) => setTimeout(resolve, 1500));
	return reviews[movieId] || [];
}

export function getGenres() {
	return Array.from(new Set(movies.map((m) => m.genre))).sort();
}

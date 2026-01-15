export interface Movie {
	id: string;
	title: string;
	description: string;
	genre: string;
	releaseYear: number;
	rating: number;
	poster: string;
	runtime: number;
}

export interface MovieReview {
	id: string;
	movieId: string;
	author: string;
	rating: number;
	text: string;
	createdAt: string;
}

export interface MovieListResponse {
	movies: Movie[];
	total: number;
	page: number;
	perPage: number;
}

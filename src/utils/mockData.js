export const MOCK_MOVIES = {
    data: {
      results: [
        {
          id: 27205,
          title: "Inception",
          overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
          poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
          backdrop_path: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
          vote_average: 8.8,
          release_date: "2010-07-15",
          genre_ids: [28, 878, 12]
        },
        {
          id: 157336,
          title: "Interstellar",
          overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
          poster_path: "/gEU2QlsUUHXjNpevdBRZcj1syUS.jpg",
          backdrop_path: "/pbrkL804c8yAv3zBZR4QPEafpAR.jpg",
          vote_average: 8.6,
          release_date: "2014-11-05",
          genre_ids: [12, 18, 878]
        },
        {
          id: 155,
          title: "The Dark Knight",
          overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
          poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
          backdrop_path: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
          vote_average: 9.0,
          release_date: "2008-07-16",
          genre_ids: [18, 28, 80, 53]
        },
        {
          id: 19995,
          title: "Avatar",
          overview: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization.",
          poster_path: "/kyeqWdyKINLSYWZWTcgmAgleEx7.jpg",
          backdrop_path: "/vL5LR6WdxWPjLPFRLe133ZXWfwU.jpg",
          vote_average: 7.9,
          release_date: "2009-12-15",
          genre_ids: [28, 12, 14, 878]
        },
        {
          id: 603,
          title: "The Matrix",
          overview: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
          poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
          backdrop_path: "/l4QHerS0S0zELi07s2Wls9EmtF9.jpg",
          vote_average: 8.7,
          release_date: "1999-03-30",
          genre_ids: [28, 878]
        },
        {
          id: 299534,
          title: "Avengers: Endgame",
          overview: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions.",
          poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
          backdrop_path: "/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
          vote_average: 8.3,
          release_date: "2019-04-24",
          genre_ids: [12, 878, 28]
        },
        {
          id: 597,
          title: "Titanic",
          overview: "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic, 84 years later.",
          poster_path: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
          backdrop_path: "/rzdPqYx7Um4FUZeD8L43R2m4U92.jpg",
          vote_average: 7.9,
          release_date: "1997-11-18",
          genre_ids: [18, 10749]
        },
        {
          id: 98,
          title: "Gladiator",
          overview: "In the year 180, the death of emperor Marcus Aurelius throws the Roman Empire into chaos.",
          poster_path: "/ty8TGRWGIlm1cPBGZyCksPeyZ8K.jpg",
          backdrop_path: "/cIXxEnP1SADlI26bT5gK21eP0B.jpg",
          vote_average: 8.2,
          release_date: "2000-05-01",
          genre_ids: [28, 18, 12]
        },
        {
          id: 329,
          title: "Jurassic Park",
          overview: "A wealthy entrepreneur secretly creates a theme park featuring living dinosaurs drawn from prehistoric DNA.",
          poster_path: "/oU7Oq2kFAAlGqbU4TwbhAHuwUZe.jpg",
          backdrop_path: "/t0CjExa4L4C0E5Q3BssyBvtoebp.jpg",
          vote_average: 7.9,
          release_date: "1993-06-11",
          genre_ids: [12, 878]
        },
        {
          id: 557,
          title: "Spider-Man",
          overview: "After being bitten by a genetically altered spider, nerdy high school student Peter Parker is endowed with amazing powers.",
          poster_path: "/gh4cZbhZxyTbgxQPxD0dOudNPTn.jpg",
          backdrop_path: "/nJ0WeCVVRBxuZhmB2P1Pus0B47F.jpg",
          vote_average: 7.3,
          release_date: "2002-05-01",
          genre_ids: [14, 28]
        }
      ],
      total_pages: 1,
      total_results: 10,
    }
  };
  
  export const MOCK_GENRES = {
    data: {
      genres: [
        { id: 28, name: "Action" },
        { id: 12, name: "Adventure" },
        { id: 878, name: "Science Fiction" },
        { id: 18, name: "Drama" },
        { id: 53, name: "Thriller" },
        { id: 80, name: "Crime" },
        { id: 14, name: "Fantasy" },
        { id: 10749, name: "Romance" },
      ]
    }
  };
  
  // Real YouTube trailer IDs for these movies so the trailer functionality works
  const TRAILERS = {
    27205: "YoHD9XEInc0",  // Inception
    157336: "zSWdZVtXT7E", // Interstellar
    155: "EXeTwQWrcwY",    // The Dark Knight
    19995: "5PSNL1qE6VY",  // Avatar
    603: "vKQi3bNUM1Y",    // The Matrix
    299534: "TcMBFSGVi1c", // Avengers: Endgame
    597: "CHekzSiZcw4",    // Titanic
    98: "owK1qxDselE",     // Gladiator
    329: "QDatC4jeWWo",    // Jurassic Park
    557: "t06RUxPbp_c"     // Spider-Man
  };
  
  // Create full movie details dynamically for any requested mock movie
  export const MOCK_MOVIE_DETAILS = (id) => {
    const defaultData = MOCK_MOVIES.data.results.find(m => m.id === parseInt(id)) || MOCK_MOVIES.data.results[0];
    const videoKey = TRAILERS[defaultData.id] || "dQw4w9WgXcQ"; // Fallback to Rickroll if unknown
    
    return {
      data: {
        ...defaultData,
        genres: [{ id: 28, name: "Action" }],
        runtime: 140,
        videos: { 
          results: [
            {
              id: "5fa232b7937a07003c20058b",
              iso_639_1: "en",
              iso_3166_1: "US",
              name: "Official Trailer",
              key: videoKey,
              site: "YouTube",
              size: 1080,
              type: "Trailer",
              official: true,
              published_at: "2010-05-11T02:08:49.000Z"
            }
          ] 
        },
        credits: {
           cast: [
              { id: 1, name: "Lead Actor", character: "Hero", profile_path: null },
              { id: 2, name: "Supporting Actor", character: "Sidekick", profile_path: null }
           ]
        },
        similar: MOCK_MOVIES
      }
    };
  };

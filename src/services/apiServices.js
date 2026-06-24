// Local high-fidelity fallback database matching the design layout
const MOCK_WEATHER = {
  main: { temp: 24, pressure: 1010, humidity: 83 },
  wind: { speed: 3.7 },
  weather: [{ main: "Heavy rain", description: "heavy intensity rain", icon: "10d" }]
};

const MOCK_NEWS = [
  {
    title: "Want to climb Mount Everest?",
    publishedAt: "2023-02-20T19:35:00Z",
    urlToImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    description: "In the years since human beings first reached the summit of Mount Everest in 1953, climbing the world's highest mountain has changed dramatically. Today, hundreds of mountaineers manage the feat each year thanks to improvements in knowledge, technology, and the significant infrastructure provided by commercially guided expeditions that provide a veritable highway up the mountain for those willing to accept both the risks and the costs."
  },
  {
    title: "NASA Explores New Lunar Details and Prepares Artemis Mission",
    publishedAt: "2023-02-21T10:15:00Z",
    urlToImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    description: "NASA's latest space telescope and orbiters are capturing unprecedented high-resolution details of the lunar south pole. Scientists have confirmed the presence of large quantities of water ice in permanently shadowed craters, raising hopes for future sustainable lunar bases. The agency is ramping up testing of its SLS rocket engines and spacesuit designs in preparation for the upcoming crewed lunar landing mission next year."
  },
  {
    title: "The Future of AI and Robotics in Daily Human Workflows",
    publishedAt: "2023-02-22T08:45:00Z",
    urlToImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
    description: "Artificial intelligence has shifted from purely analytical applications to active real-world operations. New humanoid robotics trials in major manufacturing plants show massive efficiency gains. Experts debate the future of labor as robotics become more affordable, autonomous, and integrated into standard warehouse operations and hospitality customer service desk duties."
  },
  {
    title: "Global Green Energy Initiative Expands Solar & Wind Infrastructures",
    publishedAt: "2023-02-23T14:20:00Z",
    urlToImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    description: "Wind turbines and massive solar farm grids are being deployed at record speeds across regions as energy costs climb. A joint coalition of nations has pledged over fifty billion dollars to subsidize clean energy infrastructure. The shift is already lowering reliance on coal and reducing retail electricity bills for consumers, though grid battery storage stability challenges still remain."
  },
  {
    title: "Deep Sea Exploration Reveals Bizarre Bioluminescent Creatures",
    publishedAt: "2023-02-24T11:00:00Z",
    urlToImage: "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=800&auto=format&fit=crop",
    description: "An oceanographic submarine research group has successfully retrieved photographic evidence of previously unclassified marine organisms living near thermal vents six thousand meters deep. These species thrive in absolute darkness and extreme atmospheric pressures, utilizing glowing appendages and chemical synthesis to capture prey and survive in conditions previously deemed unlivable."
  }
];

const MOCK_MOVIES = {
  Action: [
    {
      imdbID: "tt1234501",
      Title: "Black Adam",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BYzZkOGUwMzMtMTgyNS00YjFlLTg5NzYtZTE3Y2E5YTA5NDUwXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
      Genre: "Action, Adventure, Fantasy",
      imdbRating: "6.5/10",
      Runtime: "125 min",
      Plot: "Nearly 5,000 years after he was bestowed with the almighty powers of the ancient gods--and imprisoned just as quickly--Black Adam is freed from his earthly tomb, ready to unleash his unique form of justice on the modern world.",
      Actors: "Dwayne Johnson, Aldis Hodge, Pierce Brosnan"
    },
    {
      imdbID: "tt1234502",
      Title: "Eternals",
      Year: "2021",
      Poster: "https://m.media-amazon.com/images/M/MV5BMTExZmVjY2ItYTAzYi00MDdlLTg2YmMtNDg3YjkwNzY5My0yXkEyXkFqcGdeQXVyODIyOTEyODQ@._V1_SX300.jpg",
      Genre: "Action, Adventure, Fantasy",
      imdbRating: "6.3/10",
      Runtime: "156 min",
      Plot: "The saga of the Eternals, a race of immortal beings who lived on Earth and shaped its history and civilizations.",
      Actors: "Gemma Chan, Richard Madden, Angelina Jolie"
    },
    {
      imdbID: "tt1234503",
      Title: "Top Gun: Maverick",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BZWYzOGEwNTgtNWU3NS00ZGQ0LThjODUtM2FiODVkM2FkZDU5XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
      Genre: "Action, Drama",
      imdbRating: "8.3/10",
      Runtime: "130 min",
      Plot: "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN's elite graduates on a mission.",
      Actors: "Tom Cruise, Miles Teller, Jennifer Connelly"
    },
    {
      imdbID: "tt1234504",
      Title: "Tenet",
      Year: "2020",
      Poster: "https://m.media-amazon.com/images/M/MV5BMzU3YWYwNTQtMDI2MC00IU04LTlkOTEtY2UxOTIyZTkyYWJNXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
      Genre: "Action, Sci-Fi",
      imdbRating: "7.3/10",
      Runtime: "150 min",
      Plot: "Armed with only one word, Tenet, and fighting for the survival of the entire world, a Protagonist journeys through a twilight world of international espionage on a mission that will unfold in something beyond real time.",
      Actors: "John David Washington, Robert Pattinson, Elizabeth Debicki"
    }
  ],
  Thriller: [
    {
      imdbID: "tt1234505",
      Title: "Oxygen",
      Year: "2021",
      Poster: "https://m.media-amazon.com/images/M/MV5BYzA2Nzk5M2EtNWY4Yi00ZDY1LTg0N2UtYjkyY2UxYjE1MzQxXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
      Genre: "Sci-Fi, Thriller",
      imdbRating: "6.5/10",
      Runtime: "100 min",
      Plot: "A woman wakes up in a cryogenic chamber with no memory of who she is, and has to find a way out before her oxygen runs out.",
      Actors: "Mélanie Laurent, Mathieu Amalric"
    },
    {
      imdbID: "tt1234506",
      Title: "Smile",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BZjE2ZWIwMWEtNGFlMy00MzhkLTgzZjUtYTMyMWYwYWE5NDY1XkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_SX300.jpg",
      Year: "2022",
      Genre: "Horror, Mystery, Thriller",
      imdbRating: "6.7/10",
      Runtime: "115 min",
      Plot: "After witnessing a bizarre, traumatic incident involving a patient, Dr. Rose Cotter starts experiencing frightening occurrences.",
      Actors: "Sosie Bacon, Jessie T. Usher, Kyle Gallner"
    },
    {
      imdbID: "tt1234507",
      Title: "The Gray Man",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BOWY4MmFiY2QtMzE1YS00NTg1LWIwOTQtYTI4MTdhODcxYjAxXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
      Genre: "Action, Thriller",
      imdbRating: "6.5/10",
      Runtime: "122 min",
      Plot: "When the CIA's most skilled mercenary accidentally uncovers dark agency secrets, he becomes a primary target and is hunted.",
      Actors: "Ryan Gosling, Chris Evans, Ana de Armas"
    },
    {
      imdbID: "tt1234508",
      Title: "The Menu",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BMzQyNzk1NzYtMGYyMi00NDVmLWExYjUtZWY3MTExZDE4Y2QzXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg",
      Genre: "Comedy, Horror, Thriller",
      imdbRating: "7.2/10",
      Runtime: "107 min",
      Plot: "A young couple travels to a remote island to eat at an exclusive restaurant where the chef has prepared a lavish menu, with some shocking surprises.",
      Actors: "Ralph Fiennes, Anya Taylor-Joy, Nicholas Hoult"
    }
  ],
  Horror: [
    {
      imdbID: "tt1234509",
      Title: "M3GAN",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BMDk4MTdhYzEtODFkYS00Nzg0LTg4NjQtM2FhN2FmZDEyOTIxXkEyXkFqcGdeQXVyMjMxODMyMw@@._V1_SX300.jpg",
      Genre: "Horror, Sci-Fi, Thriller",
      imdbRating: "6.4/10",
      Runtime: "102 min",
      Plot: "A toy-company roboticist builds a life-like doll that begins to take on a life of its own.",
      Actors: "Allison Williams, Violet McGraw"
    },
    {
      imdbID: "tt1234510",
      Title: "The Invitation",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BYzA4YTdmYTQtNDdiMC00Njg4LWE2ZjUtYTk3YTA1NWRmZmVhXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
      Genre: "Horror, Thriller",
      imdbRating: "5.3/10",
      Runtime: "105 min",
      Plot: "A young woman is courted and swept off her feet, only to realize a gothic conspiracy is afoot.",
      Actors: "Nathalie Emmanuel, Thomas Doherty"
    },
    {
      imdbID: "tt1234511",
      Title: "Orphan: First Kill",
      Year: "2022",
      Poster: "https://m.media-amazon.com/images/M/MV5BMjY5YTliZWMtMjQxMi00MThjLThhYjUtMDY1YzJlYTZmYmJmXkEyXkFqcGdeQXVyMTQxNzMzNDI5._V1_SX300.jpg",
      Genre: "Horror, Mystery, Thriller",
      imdbRating: "5.9/10",
      Runtime: "99 min",
      Plot: "After orchestrating a brilliant escape from an Estonian psychiatric facility, Esther travels to America by impersonating the missing daughter of a wealthy family.",
      Actors: "Isabelle Fuhrman, Julia Stiles"
    },
    {
      imdbID: "tt1234512",
      Title: "Ouija: Origin of Evil",
      Year: "2016",
      Poster: "https://m.media-amazon.com/images/M/MV5BMjA4Nzg1NzIzNF5BMl5BanBnXkFtZTgwMDk5NjQyMDI@._V1_SX300.jpg",
      Genre: "Drama, Horror, Mystery",
      imdbRating: "6.2/10",
      Runtime: "99 min",
      Plot: "In 1967 Los Angeles, a widowed mother and her two daughters unwittingly invite authentic evil into their home by introducing a new stunt to bolster their séance scam business.",
      Actors: "Elizabeth Reaser, Lulu Wilson, Annalise Basso"
    }
  ],
  Drama: [
    { imdbID: "tt0111161", Title: "The Shawshank Redemption", Year: "1994", Poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNmLWE3YTUtY2YyMWY0deg@@._V1_SX300.jpg", Genre: "Drama", imdbRating: "9.3/10", Runtime: "142 min", Plot: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.", Actors: "Tim Robbins, Morgan Freeman" },
    { imdbID: "tt0068646", Title: "The Godfather", Year: "1972", Poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwZi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg", Genre: "Crime, Drama", imdbRating: "9.2/10", Runtime: "175 min", Plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.", Actors: "Marlon Brando, Al Pacino" },
    { imdbID: "tt0109830", Title: "Forrest Gump", Year: "1994", Poster: "https://m.media-amazon.com/images/M/MV5BNDYwNzUxMjg4N15BMl5BanBnXkFtZTcwNDA0MDQyMw@@._V1_SX300.jpg", Genre: "Drama, Romance", imdbRating: "8.8/10", Runtime: "142 min", Plot: "The history of the United States from the 1950s to the '70s unfolds from the perspective of an Alabama man with an IQ of 75.", Actors: "Tom Hanks, Robin Wright" },
    { imdbID: "tt2582802", Title: "Whiplash", Year: "2014", Poster: "https://m.media-amazon.com/images/M/MV5BOTA5NDY1NTg5N15BMl5BanBnXkFtZTgwODE5ODA5MTE@._V1_SX300.jpg", Genre: "Drama, Music", imdbRating: "8.5/10", Runtime: "106 min", Plot: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing.", Actors: "Miles Teller, J.K. Simmons" }
  ],
  Romance: [
    { imdbID: "tt0120338", Title: "Titanic", Year: "1997", Poster: "https://m.media-amazon.com/images/M/MV5BYzYyN2FiYTctYWYyS00MzRlLTg5MGEtZmY5NzUxZjc4N2E3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg", Genre: "Drama, Romance", imdbRating: "7.9/10", Runtime: "194 min", Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.", Actors: "Leonardo DiCaprio, Kate Winslet" },
    { imdbID: "tt4477534", Title: "La La Land", Year: "2016", Poster: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg", Genre: "Comedy, Drama, Music, Romance", imdbRating: "8.0/10", Runtime: "128 min", Plot: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.", Actors: "Ryan Gosling, Emma Stone" },
    { imdbID: "tt0332289", Title: "The Notebook", Year: "2004", Poster: "https://m.media-amazon.com/images/M/MV5BMTk3OTM5Njg5M15BMl5BanBnXkFtZTYwMzA0ODI3._V1_SX300.jpg", Genre: "Drama, Romance", imdbRating: "7.8/10", Runtime: "123 min", Plot: "A poor young man and a rich young woman fall in love, but are soon separated by social differences and the onset of World War II.", Actors: "Ryan Gosling, Rachel McAdams" },
    { imdbID: "tt0414387", Title: "Pride & Prejudice", Year: "2005", Poster: "https://m.media-amazon.com/images/M/MV5BMTA1NDQ3ODcyODNeQTJeQWpwZ15BbWU3MDFjMzA4NDk@._V1_SX300.jpg", Genre: "Drama, Romance", imdbRating: "7.8/10", Runtime: "129 min", Plot: "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy. But Mr. Darcy reluctantly finds himself falling in love.", Actors: "Keira Knightley, Matthew Macfadyen" }
  ],
  Western: [
    { imdbID: "tt0060196", Title: "The Good, the Bad and the Ugly", Year: "1966", Poster: "https://m.media-amazon.com/images/M/MV5BOTQ5NDI1NTg5N15BMl5BanBnXkFtZTgwODE5ODA5MTE@._V1_SX300.jpg", Genre: "Western", imdbRating: "8.8/10", Runtime: "178 min", Plot: "A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.", Actors: "Clint Eastwood, Eli Wallach, Lee Van Cleef" },
    { imdbID: "tt1853728", Title: "Django Unchained", Year: "2012", Poster: "https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjUxM15BMl5BanBnXkFtZTcwODg5MTg0OQ@@._V1_SX300.jpg", Genre: "Drama, Western", imdbRating: "8.4/10", Runtime: "165 min", Plot: "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.", Actors: "Jamie Foxx, Christoph Waltz, Leonardo DiCaprio" },
    { imdbID: "tt1403865", Title: "True Grit", Year: "2010", Poster: "https://m.media-amazon.com/images/M/MV5BMTQwNTgyNTMzN15BMl5BanBnXkFtZTcwNDA2NTgyNA@@._V1_SX300.jpg", Genre: "Drama, Western", imdbRating: "7.6/10", Runtime: "110 min", Plot: "A stubborn teenager enlists the help of a tough U.S. Marshal to track down her father's murderer.", Actors: "Jeff Bridges, Matt Damon, Hailee Steinfeld" },
    { imdbID: "tt0105695", Title: "Unforgiven", Year: "1992", Poster: "https://m.media-amazon.com/images/M/MV5BODM3YWY4NmYtN2MwMC00ODkyLWEwOTEtYTcxYjEzN2U0ZTdiXkEyXkFqcGdeQXVyMTQxNzMzNDI5._V1_SX300.jpg", Genre: "Drama, Western", imdbRating: "8.2/10", Runtime: "130 min", Plot: "Retired Old West gunslinger William Munny reluctantly takes on one last job, with the help of his old partner and a young man.", Actors: "Clint Eastwood, Gene Hackman, Morgan Freeman" }
  ],
  Fantasy: [
    { imdbID: "tt0120737", Title: "The Lord of the Rings: Fellowship of the Ring", Year: "2001", Poster: "https://m.media-amazon.com/images/M/MV5BYzg0NGM2NzAtNWExNy00MjM2LWEyODAtNGEwMjkwYWJhNzMzXkEyXkFqcGdeQXVyMTMxODMyMw@@._V1_SX300.jpg", Genre: "Action, Adventure, Drama, Fantasy", imdbRating: "8.8/10", Runtime: "178 min", Plot: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth.", Actors: "Elijah Wood, Ian McKellen, Orlando Bloom" },
    { imdbID: "tt0241587", Title: "Harry Potter and the Sorcerer's Stone", Year: "2001", Poster: "https://m.media-amazon.com/images/M/MV5BMGVmMWNiMDktYjQ0Mi00MWUxLTlhYyAtMzViNWZhMzY3MjA5XkEyXkFqcGdeQXVyMTMxODMyMw@@._V1_SX300.jpg", Genre: "Adventure, Family, Fantasy", imdbRating: "7.6/10", Runtime: "152 min", Plot: "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself, his family and the terrible evil that haunts the magical world.", Actors: "Daniel Radcliffe, Rupert Grint, Emma Watson" },
    { imdbID: "tt0499549", Title: "Avatar", Year: "2009", Poster: "https://m.media-amazon.com/images/M/MV5BZDA0ODk2MTItN2U0MC00YzA0LTg3OWUtMGI3OTg3NGYyOTMwXkEyXkFqcGdeQXVyMTMxODMyMw@@._V1_SX300.jpg", Genre: "Action, Adventure, Fantasy, Sci-Fi", imdbRating: "7.9/10", Runtime: "162 min", Plot: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.", Actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver" },
    { imdbID: "tt0363771", Title: "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe", Year: "2005", Poster: "https://m.media-amazon.com/images/M/MV5BMTc0NTM5Nzg3N15BMl5BanBnXkFtZTcwMDA2OTgyNA@@._V1_SX300.jpg", Genre: "Adventure, Family, Fantasy", imdbRating: "6.9/10", Runtime: "143 min", Plot: "Four kids travel through a wardrobe to the land of Narnia and learn of their destiny to free it with the guidance of a mystical lion.", Actors: "Tilda Swinton, Georgie Henley, William Moseley" }
  ],
  Music: [
    { imdbID: "tt7053330", Title: "Bohemian Rhapsody", Year: "2018", Poster: "https://m.media-amazon.com/images/M/MV5BMTA2NDc3Njg5NDVeQTJeQWpwZ15BbWU3MDc1NDcxNTk@._V1_SX300.jpg", Genre: "Biography, Drama, Music", imdbRating: "7.9/10", Runtime: "134 min", Plot: "The story of the legendary British rock band Queen and lead singer Freddie Mercury, leading up to their famous Live Aid performance.", Actors: "Rami Malek, Lucy Boynton" },
    { imdbID: "tt1517451", Title: "A Star Is Born", Year: "2018", Poster: "https://m.media-amazon.com/images/M/MV5BN2YzNmFkYjItNDI5Mi00ODYyLTg3ODUtYzhjMGY5ZmRjMDkyXkEyXkFqcGdeQXVyMTMxODMyMw@@._V1_SX300.jpg", Genre: "Drama, Music, Romance", imdbRating: "7.6/10", Runtime: "136 min", Plot: "A musician helps a young singer find fame as age and alcoholism send his own career into a downward spiral.", Actors: "Lady Gaga, Bradley Cooper" },
    { imdbID: "tt10954058", Title: "Sound of Metal", Year: "2019", Poster: "https://m.media-amazon.com/images/M/MV5BZmI0Y2RkM2UtYjNlMC00M2JhLTg0N2ItZjg3MGQ2NGRlMDc5XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg", Genre: "Drama, Music", imdbRating: "7.7/10", Runtime: "120 min", Plot: "A heavy-metal drummer's life is thrown into freefall when he begins to lose his hearing.", Actors: "Riz Ahmed, Olivia Cooke" },
    { imdbID: "tt3545086", Title: "Sing Street", Year: "2016", Poster: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg", Genre: "Comedy, Drama, Music, Romance", imdbRating: "7.9/10", Runtime: "106 min", Plot: "A boy growing up in Dublin during the 1980s escapes his strained family life by starting a band to impress the mysterious girl he likes.", Actors: "Ferdia Walsh-Peelo, Lucy Boynton" }
  ],
  Fiction: [
    { imdbID: "tt0816692", Title: "Interstellar", Year: "2014", Poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxODAtODA2OC00OTk4LThjNDktYzNlYTQ4MTkwMzkxXkEyXkFqcGdeQXVyMTAyOTE0NDY1._V1_SX300.jpg", Genre: "Adventure, Drama, Sci-Fi", imdbRating: "8.7/10", Runtime: "169 min", Plot: "When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.", Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain" },
    { imdbID: "tt1375666", Title: "Inception", Year: "2010", Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg", Genre: "Action, Sci-Fi, Adventure", imdbRating: "8.8/10", Runtime: "148 min", Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page" },
    { imdbID: "tt0133093", Title: "The Matrix", Year: "1999", Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDlkQzI0NTc5MDFkXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg", Genre: "Action, Sci-Fi", imdbRating: "8.7/10", Runtime: "136 min", Plot: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.", Actors: "Keanu Reeves, Laurence Fishburne" },
    { imdbID: "tt1856101", Title: "Blade Runner 2049", Year: "2017", Poster: "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjUyMzI@._V1_SX300.jpg", Genre: "Action, Drama, Mystery, Sci-Fi", imdbRating: "8.0/10", Runtime: "164 min", Plot: "A new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos.", Actors: "Ryan Gosling, Harrison Ford, Ana de Armas" }
  ],
  Comedy: [
    { imdbID: "tt0468569", Title: "The Dark Knight", Year: "2008", Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg", Genre: "Action, Crime, Drama", imdbRating: "9.0/10", Runtime: "152 min", Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.", Actors: "Christian Bale, Heath Ledger, Aaron Eckhart" }
  ],
  Sports: [
    { imdbID: "tt0075147", Title: "Rocky", Year: "1976", Poster: "https://m.media-amazon.com/images/M/MV5BMTY5NTc2NjYwOV5BMl5BanBnXkFtZTgwMzk5OTYxMDI@._V1_SX300.jpg", Genre: "Drama, Sport", imdbRating: "8.1/10", Runtime: "120 min", Plot: "A small-time boxer gets a supremely rare chance to fight the heavy-weight champion in a bout in which he strives to go the distance.", Actors: "Sylvester Stallone, Talia Shire" }
  ]
};

// Weather Client Fetcher
export const fetchCurrentWeather = async (city = "Mumbai", apiKey = "") => {
  if (!apiKey) {
    // Return high-fidelity mock data directly
    return MOCK_WEATHER;
  }
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`);
    if (!res.ok) throw new Error("Weather request failed");
    return await res.json();
  } catch (error) {
    console.error("Live weather fetch failed, falling back to mockup:", error);
    return MOCK_WEATHER;
  }
};

// News Client Fetcher
export const fetchTopHeadlines = async (category = "general", apiKey = "") => {
  if (!apiKey) {
    // Return high-fidelity mock articles
    return MOCK_NEWS;
  }
  try {
    const res = await fetch(`https://newsapi.org/v2/top-headlines?category=${category}&language=en&apiKey=${apiKey}`);
    if (!res.ok) throw new Error("News request failed");
    const data = await res.json();
    return data.articles && data.articles.length > 0 ? data.articles : MOCK_NEWS;
  } catch (error) {
    console.error("Live news fetch failed, falling back to mockup:", error);
    return MOCK_NEWS;
  }
};

// Movie Client Search by Category/Genre
export const searchMovieByGenre = async (genre, apiKey = "") => {
  if (!apiKey) {
    // Return matching mock list
    return MOCK_MOVIES[genre] || MOCK_MOVIES["Action"];
  }
  try {
    const query = genre.toLowerCase();
    const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`);
    if (!res.ok) throw new Error("Movie request failed");
    const data = await res.json();
    return data.Search || MOCK_MOVIES[genre] || MOCK_MOVIES["Action"];
  } catch (error) {
    console.error(`Live movie search for genre ${genre} failed, falling back to mockup:`, error);
    return MOCK_MOVIES[genre] || MOCK_MOVIES["Action"];
  }
};

// Movie Details Payload Fetcher
export const fetchMovieDetails = async (imdbID, apiKey = "") => {
  if (!apiKey) {
    // Search within mock database
    for (const genre in MOCK_MOVIES) {
      const match = MOCK_MOVIES[genre].find(m => m.imdbID === imdbID);
      if (match) return match;
    }
    return null;
  }
  try {
    const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${apiKey}`);
    if (!res.ok) throw new Error("Movie details request failed");
    return await res.json();
  } catch (error) {
    console.error(`Live movie details fetch for ${imdbID} failed, searching mockup:`, error);
    for (const genre in MOCK_MOVIES) {
      const match = MOCK_MOVIES[genre].find(m => m.imdbID === imdbID);
      if (match) return match;
    }
    return null;
  }
};

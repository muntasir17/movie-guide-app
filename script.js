let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let arr = [
  {
  moviename: "Inception",
  photourl: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
  rate: "⭐ 8.8",
  pg: "PG-13 • 2010 • 148 min",
  catogory1: "Action",
  catogory2: "Adventure",
  catogory3: "Sci-Fi",
  plot: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
  castName: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page"
},
{
  moviename: "The Godfather",
  photourl: "https://play-lh.googleusercontent.com/ZucjGxDqQ-cHIN-8YA1HgZx7dFhXkfnz73SrdRPmOOHEax08sngqZMR_jMKq0sZuv5P7-T2Z2aHJ1uGQiys",
  rate: "⭐ 9.2",
  pg: "R • 1972 • 175 min",
  catogory1: "Crime",
  catogory2: "Drama",
  catogory3: "Classic",
  plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
  castName: "Marlon Brando, Al Pacino, James Caan"
},
{
  moviename: "Interstellar",
  photourl: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
  rate: "⭐ 8.6",
  pg: "PG-13 • 2014 • 169 min",
  catogory1: "Adventure",
  catogory2: "Drama",
  catogory3: "Sci-Fi",
  plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
  castName: "Matthew McConaughey, Anne Hathaway, Jessica Chastain"
},
{
    moviename: "The Dark Knight",
    photourl: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    rate: "⭐ 9.0",
    pg: "PG-13 • 2008 • 152 min",
    catogory1: "Action",
    catogory2: "Crime",
    catogory3: "Drama",
    plot: "When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological and physical tests.",
    castName: "Christian Bale, Heath Ledger, Aaron Eckhart"
  },
  {
    moviename: "The Matrix",
    photourl: "https://upload.wikimedia.org/wikipedia/en/9/94/The_Matrix.jpg",
    rate: "⭐ 8.7",
    pg: "R • 1999 • 136 min",
    catogory1: "Action",
    catogory2: "Sci-Fi",
    catogory3: "Thriller",
    plot: "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    castName: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss"
  },
  {
    moviename: "Gladiator",
    photourl: "https://upload.wikimedia.org/wikipedia/en/thumb/f/fb/Gladiator_%282000_film_poster%29.png/250px-Gladiator_%282000_film_poster%29.png",
    rate: "⭐ 8.5",
    pg: "R • 2000 • 155 min",
    catogory1: "Action",
    catogory2: "Adventure",
    catogory3: "Drama",
    plot: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.",
    castName: "Russell Crowe, Joaquin Phoenix, Connie Nielsen"
  },
 {
    moviename: "Forrest Gump",
    photourl: "https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    rate: "⭐ 8.8",
    pg: "PG-13 • 1994 • 142 min",
    catogory1: "Drama",
    catogory2: "Romance",
    catogory3: "Comedy",
    plot: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold through the perspective of an Alabama man with a low IQ.",
    castName: "Tom Hanks, Robin Wright, Gary Sinise"
  },
  {
    moviename: "The Shawshank Redemption",
    photourl: "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    rate: "⭐ 9.3",
    pg: "R • 1994 • 142 min",
    catogory1: "Drama",
    catogory2: "Crime",
    catogory3: "Mystery",
    plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    castName: "Tim Robbins, Morgan Freeman, William Sadler"
  },
  {
    moviename: "Fight Club",
    photourl: "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    rate: "⭐ 8.8",
    pg: "R • 1999 • 139 min",
    catogory1: "Drama",
    catogory2: "Thriller",
    catogory3: "Crime",
    plot: "An insomniac office worker and a soap maker form an underground fight club that evolves into something much more.",
    castName: "Brad Pitt, Edward Norton, Helena Bonham Carter"
  },
  {
    moviename: "The Social Network",
    photourl: "https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png",
    rate: "⭐ 7.7",
    pg: "PG-13 • 2010 • 120 min",
    catogory1: "Biography",
    catogory2: "Drama",
    catogory3: "History",
    plot: "The story of the founding of Facebook and the lawsuits that followed.",
    castName: "Jesse Eisenberg, Andrew Garfield, Justin Timberlake"
  },
  {
    moviename: "Whiplash",
    photourl: "https://static.wikia.nocookie.net/international-entertainment-project/images/9/9d/Whiplash_-_poster_%28Latin_American_Spanish%29.png/revision/latest?cb=20240726181537",
    rate: "⭐ 8.5",
    pg: "R • 2014 • 107 min",
    catogory1: "Drama",
    catogory2: "Music",
    catogory3: "Thriller",
    plot: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams are mentored by an abusive instructor.",
    castName: "Miles Teller, J.K. Simmons, Melissa Benoist"
  },
    {
    moviename: "The Prestige",
    photourl: "https://images.moviesanywhere.com/4d9df0e6b0bd732b3d1fa967b5b919fa/1adaca39-ae5e-4867-91fd-6025d3d08eb4.jpg",
    rate: "⭐ 8.5",
    pg: "PG-13 • 2006 • 130 min",
    catogory1: "Drama",
    catogory2: "Mystery",
    catogory3: "Sci-Fi",
    plot: "Two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.",
    castName: "Christian Bale, Hugh Jackman, Scarlett Johansson"
  },
  {
    moviename: "Django Unchained",
    photourl: "https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjQ1OV5BMl5BanBnXkFtZTcwODg1MDU4OA@@._V1_.jpg",
    rate: "⭐ 8.4",
    pg: "R • 2012 • 165 min",
    catogory1: "Drama",
    catogory2: "Western",
    catogory3: "Action",
    plot: "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal plantation owner in Mississippi.",
    castName: "Jamie Foxx, Christoph Waltz, Leonardo DiCaprio"
  },
  {
    moviename: "The Lion King",
    photourl: "https://lumiere-a.akamaihd.net/v1/images/p_thelionking2019_19732_c1561d41.jpeg",
    rate: "⭐ 8.5",
    pg: "G • 1994 • 88 min",
    catogory1: "Animation",
    catogory2: "Adventure",
    catogory3: "Drama",
    plot: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
    castName: "Matthew Broderick, Jeremy Irons, James Earl Jones"
  },
  {
    moviename: "The Departed",
    photourl: "https://images.justwatch.com/poster/303991201/s718/the-departed.jpg",
    rate: "⭐ 8.5",
    pg: "R • 2006 • 151 min",
    catogory1: "Crime",
    catogory2: "Drama",
    catogory3: "Thriller",
    plot: "An undercover cop and a mole in the police try to identify each other while infiltrating an Irish gang in Boston.",
    castName: "Leonardo DiCaprio, Matt Damon, Jack Nicholson"
  },
  {
    moviename: "The Avengers",
    photourl: "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/d0/Theavengersnewposter.jpg/revision/latest?cb=20140224212619",
    rate: "⭐ 8.0",
    pg: "PG-13 • 2012 • 143 min",
    catogory1: "Action",
    catogory2: "Adventure",
    catogory3: "Sci-Fi",
    plot: "Earth's mightiest heroes must come together and learn to fight as a team to stop the mischievous Loki and his alien army.",
    castName: "Robert Downey Jr., Chris Evans, Scarlett Johansson"
  },
];


let posterIMage = document.querySelector(".posterIMage");
let castText = document.querySelector(".castText");
let plotText = document.querySelector(".plotText");
let pgtext = document.querySelector(".pgtext");
let starText = document.querySelector(".starText");
let nameOfMovie = document.querySelector(".nameOfMovie");

let firstText = document.querySelector(".firstText");
let secondText = document.querySelector(".secondText");
let thirsddtext = document.querySelector(".thirsddtext");

let inp = document.querySelector(".inp");
let btn = document.querySelector(".btn");
let res  = document.querySelector(".res");
let movieCOntainer = document.querySelector(".movieCOntainer");
function movieText(){
let input = inp.value;
let match = arr.find(p=> input.toLowerCase() === p.moviename.toLowerCase());
if(match){
movieCOntainer.classList.remove("hidden");
posterIMage.src = match.photourl;
castText.innerHTML = `Cast : ` + match.castName;
plotText.innerHTML = `plot : ` + match.plot;
pgtext.innerHTML = match.pg;
starText.innerHTML = match.rate;
nameOfMovie.innerHTML = match.moviename;
firstText.innerHTML = match.catogory1;
secondText.innerHTML = match.catogory2;
thirsddtext.innerHTML = match.catogory3;
}else{
  res.innerHTML = "Movie Not found"
}
}
btn.addEventListener("click",()=>{
  let input = inp.value;
  if(input === ""){
    res.innerHTML = `Enter Movie Name`;
    setTimeout(() => {
       res.innerHTML = "";
    }, 1000);
  }else{
    movieText();
  }
});






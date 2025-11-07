// Liste de films avec images libres de droit
const movies = [
  {
    title: "Inception",
    description: "Un voleur s’infiltre dans les rêves pour voler des secrets. Un thriller de science-fiction captivant.",
    rating: "8.8",
    image: "https://images.pexels.com/photos/799131/pexels-photo-799131.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Interstellar",
    description: "Un voyage épique à travers l’espace et le temps pour sauver l’humanité.",
    rating: "8.6",
    image: "https://images.pexels.com/photos/2376756/pexels-photo-2376756.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Avatar",
    description: "Un ancien marine découvre un nouveau monde sur Pandora.",
    rating: "7.8",
    image: "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Tenet",
    description: "Un agent tente d’éviter la Troisième Guerre mondiale grâce à la manipulation du temps.",
    rating: "7.5",
    image: "https://images.pexels.com/photos/799127/pexels-photo-799127.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Dune",
    description: "Un jeune noble découvre son destin sur une planète désertique.",
    rating: "8.3",
    image: "https://images.pexels.com/photos/1257860/pexels-photo-1257860.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

const movieContainer = document.getElementById('movieContainer');
const searchInput = document.getElementById('searchInput');

// Fonction pour afficher les films
function displayMovies(list) {
  movieContainer.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}">
      <div class="card-body">
        <h3>${movie.title}</h3>
        <p>${movie.description}</p>
        <span>⭐ ${movie.rating}</span>
      </div>
    `;
    movieContainer.appendChild(card);
  });
}

// Affichage initial
displayMovies(movies);

// Recherche dynamique
searchInput.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = movies.filter(movie => movie.title.toLowerCase().includes(searchTerm));
  displayMovies(filtered);
});

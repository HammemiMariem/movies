import React, { useState, useMemo, useCallback } from 'react';
import { Search, Star, PlusCircle, Trash2 } from 'lucide-react';

// --- Default Movie Data ---
const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
    posterURL: "https://placehold.co/400x600/1e293b/ffffff?text=Inception",
    rating: 5,
  },
  {
    id: 2,
    title: "The Matrix",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality.",
    posterURL: "https://placehold.co/400x600/064e3b/ffffff?text=The+Matrix",
    rating: 4,
  },
  {
    id: 3,
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterURL: "https://placehold.co/400x600/3730a3/ffffff?text=Interstellar",
    rating: 5,
  },
];


// ====================================================================
// 1. MovieCard Component
// ====================================================================
const MovieCard = ({ movie, onDelete }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-[1.02] border border-gray-100">
    <div className="relative h-64">
      <img
        src={movie.posterURL}
        alt={`${movie.title} Poster`}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.onerror = null; 
          e.target.src = "https://placehold.co/400x600/cccccc/333333?text=No+Poster";
        }}
      />
      <div className="absolute top-2 right-2 bg-yellow-500 text-white p-2 rounded-full flex items-center shadow-md">
        <Star className="w-4 h-4 mr-1 fill-white" />
        <span className="font-bold text-sm">{movie.rating}</span>
      </div>
      <button
        onClick={() => onDelete(movie.id)}
        className="absolute bottom-2 left-2 p-2 bg-red-600 text-white rounded-full opacity-80 hover:opacity-100 transition duration-200 shadow-lg"
        title="Remove Movie"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
    <div className="p-4 flex-grow">
      <h3 className="text-xl font-bold text-gray-900 mb-1">{movie.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-3">{movie.description}</p>
    </div>
  </div>
);


// ====================================================================
// 2. Filter Component
// ====================================================================
const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => (
  <div className="flex flex-col md:flex-row gap-4 p-6 bg-white rounded-xl shadow-xl border-t-4 border-indigo-500 mb-8 w-full max-w-4xl">
    <div className="relative w-full md:w-1/2">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Filter by title..."
        value={titleFilter}
        onChange={(e) => onTitleChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
      />
    </div>
    <div className="relative w-full md:w-1/2">
      <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-yellow-500 fill-yellow-500" />
      <input
        type="number"
        placeholder="Filter by minimum rating (1-5)..."
        value={ratingFilter}
        onChange={(e) => onRatingChange(e.target.value)}
        min="1"
        max="5"
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
      />
    </div>
  </div>
);


// ====================================================================
// 3. AddMovie Form Component
// ====================================================================
const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 3,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? Math.max(1, Math.min(5, Number(value))) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.rating) {
      onAddMovie({
        ...formData,
        id: Date.now(), // Use timestamp for unique ID
        rating: Number(formData.rating),
      });
      // Reset form
      setFormData({
        title: '',
        description: '',
        posterURL: '',
        rating: 3,
      });
    } else {
      // In a real app, this would show a modal or inline error message
      console.error("Please fill required fields (Title, Description, Rating).");
    }
  };

  return (
    <div className="w-full max-w-4xl bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
        <PlusCircle className="w-6 h-6 mr-2" />
        Add New Movie
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="title"
          placeholder="Title (Required)"
          value={formData.title}
          onChange={handleChange}
          className="col-span-1 md:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <input
          type="url"
          name="posterURL"
          placeholder="Poster Image URL (Optional)"
          value={formData.posterURL}
          onChange={handleChange}
          className="col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          value={formData.rating}
          onChange={handleChange}
          min="1"
          max="5"
          className="col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <textarea
          name="description"
          placeholder="Description (Required)"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="col-span-1 md:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <button
          type="submit"
          className="col-span-1 md:col-span-2 w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg mt-2"
        >
          Add Movie to Collection
        </button>
      </form>
    </div>
  );
};


// ====================================================================
// 4. MovieList Component
// ====================================================================
const MovieList = ({ movies, onDelete }) => {
  if (movies.length === 0) {
    return (
      <div className="text-center p-10 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300 w-full max-w-4xl">
        <h3 className="text-2xl font-semibold text-gray-500">No movies found.</h3>
        <p className="text-gray-400 mt-2">Try adjusting your filter settings or add a new movie.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
};


// ====================================================================
// 5. Main App Component
// ====================================================================
const App = () => {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  // Handler to add a new movie
  const handleAddMovie = useCallback((newMovie) => {
    setMovies(prevMovies => [newMovie, ...prevMovies]);
  }, []);

  // Handler to delete a movie
  const handleDeleteMovie = useCallback((id) => {
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== id));
  }, []);

  // Filtering Logic - uses useMemo for performance optimization
  const filteredMovies = useMemo(() => {
    const minRating = Number(ratingFilter) || 0;
    // 'i' flag for case-insensitive search
    const titleRegex = new RegExp(titleFilter, 'i');

    return movies.filter(movie => {
      // 1. Filter by title
      const titleMatch = titleRegex.test(movie.title);
      
      // 2. Filter by rating (minimum rating)
      const ratingMatch = movie.rating >= minRating;

      return titleMatch && ratingMatch;
    });
  }, [movies, titleFilter, ratingFilter]);


  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8 flex flex-col items-center">
      <header className="text-center mb-10 w-full max-w-4xl">
        <h1 className="text-5xl font-extrabold text-indigo-600 drop-shadow-md">
          My Movie & TV Collection
        </h1>
        <p className="text-xl text-gray-500 mt-2">Manage and discover your favorites using React Hooks.</p>
      </header>

      {/* Add Movie Section (Defined in this file) */}
      <AddMovieForm onAddMovie={handleAddMovie} />

      {/* Filter Section (Defined in this file) */}
      <Filter
        titleFilter={titleFilter}
        ratingFilter={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
      />

      {/* Movie List Section (Defined in this file) */}
      <MovieList movies={filteredMovies} onDelete={handleDeleteMovie} />
      
      <footer className="mt-10 text-gray-400 text-sm">
        Total Movies in Collection: {movies.length}
      </footer>
    </div>
  );
};

export default App;

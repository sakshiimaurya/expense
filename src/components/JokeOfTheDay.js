import React, { useState, useEffect } from 'react';
import './JokeOfTheDay.css';

function JokeOfTheDay() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch a safe joke (excluding dark and explicit content)
      const response = await fetch('https://v2.jokeapi.dev/joke/Programming,Miscellaneous,Pun?blacklistFlags=nsfw,religious,political,racist,sexist,explicit');
      
      if (!response.ok) {
        throw new Error('Failed to fetch joke');
      }
      
      const data = await response.json();
      setJoke(data);
      setLoading(false);
    } catch (err) {
      setError('Could not load joke. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  const renderJoke = () => {
    if (loading) {
      return <p className="joke-loading">Loading joke...</p>;
    }

    if (error) {
      return <p className="joke-error">{error}</p>;
    }

    if (!joke) {
      return null;
    }

    // Handle two-part jokes (setup and delivery)
    if (joke.type === 'twopart') {
      return (
        <div className="joke-content">
          <p className="joke-setup">{joke.setup}</p>
          <p className="joke-delivery">{joke.delivery}</p>
        </div>
      );
    }

    // Handle single jokes
    return (
      <div className="joke-content">
        <p className="joke-single">{joke.joke}</p>
      </div>
    );
  };

  return (
    <div className="joke-container">
      <div className="joke-header">
        <h2>😄 Joke of the Day</h2>
        <button 
          className="refresh-btn" 
          onClick={fetchJoke}
          disabled={loading}
          title="Get a new joke"
        >
          🔄
        </button>
      </div>
      {renderJoke()}
      {joke && !loading && (
        <div className="joke-category">
          <span className="category-badge">{joke.category}</span>
        </div>
      )}
    </div>
  );
}

export default JokeOfTheDay;

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState(null);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer YOUR_TMDB_BEARER_TOKEN'
    }
  };

  useEffect(() => {
    if (!id) {
      setError('No movie ID provided.');
      return;
    }

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        console.log('API Response:', res.results);

        if (res.results && res.results.length > 0) {
          const youtubeVideo = res.results.find(video => video.site === "YouTube");
          if (youtubeVideo) {
            setApiData(youtubeVideo);
          } else {
            setError('No YouTube video available for this movie.');
          }
        } else {
          setError('No video found for this movie.');
        }
      })
      .catch(err => {
        setError('Failed to load video.');
        console.error(err);
      });
  }, [id]);

  return (
    <div className="player">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <img src={back_arrow_icon} alt="Back" />
        <span>Back</span>
      </button>

      <div className="video-container">
        {error ? (
          <div className="loading" style={{ color: 'red', fontSize: '18px', textAlign: 'center' }}>
            {error}
          </div>
        ) : !apiData ? (
          <div className="loading" style={{ color: 'white', fontSize: '18px', textAlign: 'center' }}>
            Loading...
          </div>
        ) : (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${apiData.key}`}
            title={apiData.name || "Trailer"}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        )}
      </div>

      {apiData && (
        <div className="player-info">
          <div>
            <span className="info-label">Published:</span>
            <span>
              {apiData.published_at
                ? new Date(apiData.published_at).toLocaleDateString()
                : 'N/A'}
            </span>
          </div>
          <div>
            <span className="info-label">Name:</span>
            <span>{apiData.name || 'N/A'}</span>
          </div>
          <div>
            <span className="info-label">Type:</span>
            <span>{apiData.type || 'N/A'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Player;

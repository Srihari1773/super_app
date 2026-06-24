import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTopHeadlines } from "../services/apiServices";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await fetchTopHeadlines();
        setArticles(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadNews();
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % articles.length);
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [articles]);

  const handleBrowseClick = () => {
    navigate("/movies");
  };

  if (articles.length === 0) {
    return (
      <div className="widget-news" style={{ justifyContent: "center", alignItems: "center", padding: "20px" }}>
        <span>Loading news...</span>
      </div>
    );
  }

  const article = articles[index];
  const dateObj = new Date(article.publishedAt);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric"
  }) + " | " + dateObj.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });

  return (
    <div className="widget-news">
      <div
        className="news-image"
        style={{ backgroundImage: `url(${article.urlToImage})` }}
      >
        <div className="news-image-overlay">
          <div className="news-title">{article.title}</div>
          <div className="news-date">{formattedDate}</div>
        </div>
      </div>
      <div className="news-content">
        {article.description}
      </div>
      <button className="news-browse-btn" onClick={handleBrowseClick}>
        Browse
      </button>
    </div>
  );
};

export default NewsWidget;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { AlertCircle } from "lucide-react";

const CATEGORIES_DATA = [
  {
    id: "Action",
    title: "Action",
    color: "#FF7422",
    image: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Drama",
    title: "Drama",
    color: "#D7A4FF",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Romance",
    title: "Romance",
    color: "#E76288",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Thriller",
    title: "Thriller",
    color: "#84C2FF",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Western",
    title: "Western",
    color: "#A15138",
    image: "https://images.unsplash.com/photo-1533240332313-0db49b439ad3?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Horror",
    title: "Horror",
    color: "#7358FF",
    image: "https://images.unsplash.com/photo-1505635339347-2914ff5f6953?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Fantasy",
    title: "Fantasy",
    color: "#FF4ADE",
    image: "https://images.unsplash.com/photo-1519074002996-a69e7ac46a42?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Music",
    title: "Music",
    color: "#E7C021",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "Fiction",
    title: "Fiction",
    color: "#6CFFA2",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300&auto=format&fit=crop"
  }
];

const Categories = () => {
  const setCategories = useStore((state) => state.setCategories);
  const initialCategories = useStore((state) => state.categories);
  const navigate = useNavigate();

  const [selected, setSelected] = useState(initialCategories || []);

  const handleToggleCategory = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleRemoveCategory = (id) => {
    setSelected(selected.filter((item) => item !== id));
  };

  const handleNextPage = () => {
    if (selected.length >= 3) {
      setCategories(selected);
      navigate("/dashboard");
    }
  };

  return (
    <div className="categories-container">
      <div className="categories-left">
        <div className="categories-left-content">
          <h2 className="brand-title" style={{ fontSize: "2.2rem", marginBottom: "10px" }}>Super app</h2>
          <h1>Choose your entertainment category</h1>

          <div className="selected-chips">
            {selected.map((item) => (
              <div key={item} className="category-chip">
                {item}
                <button onClick={() => handleRemoveCategory(item)}>X</button>
              </div>
            ))}
          </div>

          {selected.length < 3 && (
            <div className="validation-warning">
              <AlertCircle size={18} />
              <span>Minimum 3 categories required</span>
            </div>
          )}
        </div>
      </div>

      <div className="categories-right">
        <div className="category-grid">
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selected.includes(cat.id);
            return (
              <div
                key={cat.id}
                className={`category-card ${isSelected ? "selected" : ""}`}
                style={{ backgroundColor: cat.color }}
                onClick={() => handleToggleCategory(cat.id)}
              >
                <div className="category-card-title">{cat.title}</div>
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="category-card-img"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            );
          })}
        </div>

        <button
          className="next-btn"
          disabled={selected.length < 3}
          onClick={handleNextPage}
        >
          Next Page
        </button>
      </div>
    </div>
  );
};

export default Categories;

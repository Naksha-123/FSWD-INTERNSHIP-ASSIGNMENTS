import React, { useState } from 'react';
import './Filters.css';

const Filters = ({ onFilterChange, categories, brands }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('');

  const handleCategoryChange = (category) => {
    const newCategory = selectedCategory === category ? '' : category;
    setSelectedCategory(newCategory);
    onFilterChange({ category: newCategory, brand: selectedBrand, priceRange, sortBy });
  };

  const handleBrandChange = (brand) => {
    const newBrand = selectedBrand === brand ? '' : brand;
    setSelectedBrand(newBrand);
    onFilterChange({ category: selectedCategory, brand: newBrand, priceRange, sortBy });
  };

  const handlePriceChange = (type, value) => {
    const newPriceRange = { ...priceRange, [type]: value };
    setPriceRange(newPriceRange);
    onFilterChange({ category: selectedCategory, brand: selectedBrand, priceRange: newPriceRange, sortBy });
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    onFilterChange({ category: selectedCategory, brand: selectedBrand, priceRange, sortBy: sort });
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange({ min: '', max: '' });
    setSortBy('');
    onFilterChange({ category: '', brand: '', priceRange: { min: '', max: '' }, sortBy: '' });
  };

  return (
    <div className="filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <button className="clear-filters" onClick={clearFilters}>
          Clear All
        </button>
      </div>

      <div className="filter-section">
        <h4>Categories</h4>
        <div className="filter-options">
          {categories.map(category => (
            <label key={category} className="filter-option">
              <input
                type="checkbox"
                checked={selectedCategory === category}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Brands</h4>
        <div className="filter-options">
          {brands.map(brand => (
            <label key={brand} className="filter-option">
              <input
                type="checkbox"
                checked={selectedBrand === brand}
                onChange={() => handleBrandChange(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-range">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => handlePriceChange('min', e.target.value)}
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => handlePriceChange('max', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <h4>Sort By</h4>
        <select value={sortBy} onChange={(e) => handleSortChange(e.target.value)}>
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
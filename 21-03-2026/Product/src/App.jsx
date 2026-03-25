import React, { useState, useMemo } from 'react';
import Header from './components/Header/Header';
import ProductList from './components/ProductList/ProductList';
import Filters from './components/Filters/Filters';
import { products } from './data/products';
import './App.css';

function App() {
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    priceRange: { min: '', max: '' },
    sortBy: ''
  });

  // Get unique categories and brands for filters
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories;
  }, []);

  const brands = useMemo(() => {
    const uniqueBrands = [...new Set(products.map(p => p.brand))];
    return uniqueBrands;
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    // Filter by brand
    if (filters.brand) {
      filtered = filtered.filter(p => p.brand === filters.brand);
    }

    // Filter by price range
    if (filters.priceRange.min) {
      filtered = filtered.filter(p => p.price >= parseFloat(filters.priceRange.min));
    }
    if (filters.priceRange.max) {
      filtered = filtered.filter(p => p.price <= parseFloat(filters.priceRange.max));
    }

    // Sort products
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
    }

    return filtered;
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <aside className="sidebar">
          <Filters
            onFilterChange={handleFilterChange}
            categories={categories}
            brands={brands}
          />
        </aside>
        <main className="content">
          <div className="results-info">
            <p>Showing {filteredProducts.length} of {products.length} products</p>
          </div>
          <ProductList products={filteredProducts} />
        </main>
      </div>
    </div>
  );
  return (
  <div className="app">
    <Header />
    <div className="main-container">
      <aside className="sidebar">
        <Filters
          onFilterChange={handleFilterChange}
          categories={categories}
          brands={brands}
        />
      </aside>
      <main className="content">
        <div className="results-info">
          <p>Showing {filteredProducts.length} of {products.length} products</p>
        </div>
        <ProductList products={filteredProducts} />
      </main>
    </div>
  </div>
);
}

export default App;
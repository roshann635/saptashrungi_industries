import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Search, SlidersHorizontal, X, ArrowUpDown,
  ShoppingBag, Check, Layers
} from 'lucide-react';

import { productAPI, categoryAPI } from '../services/api';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../utils/seedData';
import { MALL_FLOORS } from '../data/mallCatalog';
import { enrichProduct } from '../utils/productHelpers';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductCard from '../components/common/ProductCard';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('category') || '';
  const activeFloorParam = searchParams.get('floor') || '';
  const activeQueryParam = searchParams.get('q') || '';

  const [rawProducts, setRawProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(activeQueryParam);
  const [selectedCategory, setSelectedCategory] = useState(activeCategoryParam);
  const [selectedFloor, setSelectedFloor] = useState(activeFloorParam);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(activeCategoryParam);
    setSelectedFloor(activeFloorParam);
    if (activeQueryParam !== searchQuery) {
      setSearchQuery(activeQueryParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategoryParam, activeFloorParam, activeQueryParam]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [prodRes, catRes] = await Promise.allSettled([
          productAPI.getAll({ limit: 100 }),
          categoryAPI.getAll(),
        ]);

        if (prodRes.status === 'fulfilled' && prodRes.value.data?.data?.length > 0) {
          const apiItems = prodRes.value.data.data;
          const apiSlugs = new Set(apiItems.map((p) => p.slug));
          setRawProducts([
            ...apiItems,
            ...INITIAL_PRODUCTS.filter((p) => !apiSlugs.has(p.slug)),
          ]);
        }
        if (catRes.status === 'fulfilled' && catRes.value.data?.data?.length > 0) {
          setCategories(catRes.value.data.data);
        }
      } catch {
        // Fallback to local seed catalog
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const products = useMemo(() => rawProducts.map(enrichProduct), [rawProducts]);

  const updateUrlParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const handleCategorySelect = (slug) => {
    const nextVal = selectedCategory === slug ? '' : slug;
    setSelectedCategory(nextVal);
    updateUrlParam('category', nextVal);
  };

  const handleFloorSelect = (floorKey) => {
    const nextVal = selectedFloor === floorKey ? '' : floorKey;
    setSelectedFloor(nextVal);
    updateUrlParam('floor', nextVal);
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedFloor('');
    setSelectedMaterial('');
    setSearchQuery('');
    setSortBy('newest');
    setSearchParams({});
  };

  const allMaterials = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (Array.isArray(p.materials)) {
        p.materials.forEach((m) => set.add(m));
      }
    });
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedFloor) {
      result = result.filter((p) => p.floor === selectedFloor);
    }

    if (selectedCategory) {
      result = result.filter((p) => {
        const catSlug = p.category?.slug || '';
        const catName = p.category?.name || p.categoryName || '';
        const matchSlug = catSlug.toLowerCase() === selectedCategory.toLowerCase();
        const matchName = catName.toLowerCase().replace(/\s+/g, '-').includes(selectedCategory.toLowerCase());
        return matchSlug || matchName;
      });
    }

    if (selectedMaterial) {
      result = result.filter(
        (p) => Array.isArray(p.materials) && p.materials.includes(selectedMaterial)
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.mallCategory?.toLowerCase().includes(q) ||
          p.categoryName?.toLowerCase().includes(q) ||
          p.shortDescription?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.materials?.some((m) => m.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'alpha-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'alpha-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [products, selectedFloor, selectedCategory, selectedMaterial, searchQuery, sortBy]);

  const activeFloorObj = MALL_FLOORS.find((f) => f.key === selectedFloor);

  return (
    <>
      <Helmet>
        <title>
          {activeFloorObj ? `${activeFloorObj.label}: ${activeFloorObj.title}` : 'Showroom Catalogue'} | Saptashrungi Furniture
        </title>
        <meta
          name="description"
          content="Explore Saptashrungi Furniture's multi-floor showroom catalogue across living, dining, bedroom, modular kitchens, office & institutional divisions."
        />
      </Helmet>

      {/* Header Banner */}
      <div className="bg-espresso text-ivory py-12 border-b border-brass/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Showroom Catalogue' }]} light />
          <div className="mt-4 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brass-light block mb-1">
              {activeFloorObj ? `${activeFloorObj.label} • ${activeFloorObj.subtitle}` : 'All Floors • Direct Factory Catalogue'}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory">
              {activeFloorObj ? activeFloorObj.title : 'Furniture Product Catalogue'}
            </h1>
            <p className="mt-3 text-sm md:text-base text-ivory/75 font-light">
              {activeFloorObj
                ? activeFloorObj.description
                : 'Switch wood polish & fabric swatches directly on any piece, pin favorites to your Moodboard, or add directly to your Quotation Basket.'}
            </p>
          </div>

          {/* Mall Floor Filter Pills */}
          <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => handleFloorSelect('')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                !selectedFloor
                  ? 'bg-brass text-ivory'
                  : 'bg-white/10 text-ivory/80 hover:bg-white/15'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> All Floors
            </button>
            {MALL_FLOORS.map((floor) => {
              const active = selectedFloor === floor.key;
              return (
                <button
                  key={floor.key}
                  type="button"
                  onClick={() => handleFloorSelect(floor.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    active
                      ? 'bg-ivory text-espresso'
                      : 'bg-white/10 text-ivory/85 hover:bg-white/15'
                  }`}
                >
                  <span className="text-brass-light">{floor.code}</span>
                  <span>{floor.title.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-stone min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Controls Bar */}
          <div className="bg-ivory p-4 rounded-2xl border border-taupe shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="relative w-full md:w-88">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, walnut, desks, dining..."
                aria-label="Search furniture products"
                className="w-full pl-10 pr-8 py-2.5 text-sm bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-espresso cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-sm font-semibold rounded-xl bg-stone border border-taupe text-espresso shrink-0"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters {selectedCategory || selectedFloor ? '(Active)' : ''}</span>
              </button>

              <div className="flex items-center gap-2 min-w-0 max-w-full flex-1 sm:flex-initial justify-end">
                <ArrowUpDown className="w-4 h-4 text-muted hidden sm:block shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="w-full sm:w-auto min-w-0 max-w-full px-2.5 sm:px-3 py-2 text-sm bg-stone rounded-xl border border-taupe text-espresso focus:outline-none focus:border-brass"
                >
                  <option value="newest">Showroom Curated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="alpha-asc">Alphabetical (A - Z)</option>
                  <option value="alpha-desc">Alphabetical (Z - A)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="lg:hidden mb-8 bg-ivory p-5 rounded-2xl border border-taupe shadow-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-taupe">
                <h3 className="font-heading font-bold text-sm text-espresso">Filter by Category</h3>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="text-xs font-bold text-muted hover:text-espresso p-1"
                >
                  Close &times;
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      handleCategorySelect(cat.slug);
                      setMobileFilterOpen(false);
                    }}
                    className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-espresso text-ivory'
                        : 'bg-stone text-espresso hover:bg-taupe/40'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              {(selectedCategory || selectedFloor || selectedMaterial) && (
                <div className="pt-2 border-t border-taupe flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      handleClearFilters();
                      setMobileFilterOpen(false);
                    }}
                    className="text-xs text-brass font-bold hover:underline"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sidebar + Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="hidden lg:block lg:col-span-1 space-y-6">
              <div className="bg-ivory p-6 rounded-2xl border border-taupe shadow-2xs">
                <div className="flex items-center justify-between pb-4 border-b border-taupe">
                  <h3 className="font-heading font-bold text-base text-espresso">Categories</h3>
                  {(selectedCategory || selectedFloor || selectedMaterial) && (
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="text-xs text-brass hover:underline font-semibold cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategorySelect(cat.slug)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-espresso text-ivory'
                            : 'text-espresso/85 hover:bg-stone'
                        }`}
                      >
                        <span className="line-clamp-1">{cat.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {allMaterials.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-taupe">
                    <h4 className="font-heading font-bold text-sm text-espresso mb-3">
                      Filter by Material
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {allMaterials.map((mat) => (
                        <button
                          key={mat}
                          type="button"
                          onClick={() => setSelectedMaterial(selectedMaterial === mat ? '' : mat)}
                          className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-colors cursor-pointer ${
                            selectedMaterial === mat
                              ? 'bg-brass text-ivory'
                              : 'bg-stone text-muted hover:text-espresso border border-taupe/70'
                          }`}
                        >
                          {mat}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            <main className="lg:col-span-3">
              {(selectedFloor || selectedCategory || selectedMaterial || searchQuery) && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-xs text-muted font-medium">Active Filters:</span>
                  {activeFloorObj && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-espresso text-ivory text-xs rounded-full">
                      {activeFloorObj.label}
                      <button type="button" onClick={() => handleFloorSelect('')} aria-label="Remove floor filter">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-espresso text-ivory text-xs rounded-full">
                      {categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}
                      <button type="button" onClick={() => handleCategorySelect(selectedCategory)} aria-label="Remove category filter">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedMaterial && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-brass text-ivory text-xs rounded-full">
                      {selectedMaterial}
                      <button type="button" onClick={() => setSelectedMaterial('')} aria-label="Remove material filter">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-taupe text-espresso text-xs rounded-full">
                      &quot;{searchQuery}&quot;
                      <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear search filter">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="text-xs text-brass hover:underline font-bold ml-1 cursor-pointer"
                  >
                    Reset All
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <p className="text-xs text-muted font-medium">
                  Showing <strong className="text-espresso">{filteredProducts.length}</strong> showroom pieces
                </p>
              </div>

              {loading ? (
                <Loader size="lg" text="Loading showroom catalogue..." />
              ) : filteredProducts.length === 0 ? (
                <EmptyState
                  icon={ShoppingBag}
                  title="No matching showroom pieces"
                  description="Try clearing a floor or material filter, or search for Teak, Sofa, Desk, or Wardrobe."
                  actionText="Reset All Filters"
                  onAction={handleClearFilters}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((prod, idx) => (
                    <ProductCard key={prod._id || prod.slug} product={prod} index={idx} />
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsPage;

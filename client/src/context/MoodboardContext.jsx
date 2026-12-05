import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { enrichProduct } from '../utils/productHelpers';
import { FINISH_PALETTES } from '../data/mallCatalog';

const MoodboardContext = createContext(null);

const STORAGE_KEY = 'sf_showroom_moodboard';

export const MoodboardProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [tourDefaultFloor, setTourDefaultFloor] = useState('g');
  const [spaceModalOpen, setSpaceModalOpen] = useState(false);
  const [spaceDefaultMode, setSpaceDefaultMode] = useState('office');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const isPinned = useCallback(
    (productIdOrSlug) =>
      items.some((it) => it.productId === productIdOrSlug || it.slug === productIdOrSlug),
    [items]
  );

  const togglePin = useCallback((rawProduct, options = {}) => {
    const product = enrichProduct(rawProduct);
    if (!product) return;
    const productId = product._id || product.slug;

    setItems((prev) => {
      const existing = prev.find((it) => it.productId === productId || it.slug === product.slug);
      if (existing) {
        toast.success('Removed from Showroom Shortlist');
        return prev.filter((it) => it.productId !== productId && it.slug !== product.slug);
      }

      const defaultFinish =
        options.wood ||
        options.finishSwatch ||
        product.finishSwatches?.[0] ||
        FINISH_PALETTES.modular.swatches[0];

      toast.success('Added to Showroom Shortlist / Quote Builder');
      return [
        ...prev,
        {
          productId,
          slug: product.slug,
          name: product.name,
          categoryName: product.mallCategory || product.category?.name || product.categoryName || 'Showroom Piece',
          floor: product.floor,
          floorLabel: product.floorLabel,
          finishType: product.finishType,
          finishGroupLabel: product.finishGroupLabel,
          image: product.images?.[0]?.url || `/images/products/${product.slug}.svg`,
          price: Number(options.price ?? product.price ?? 0),
          quantity: Number(options.quantity) || 1,
          woodId: defaultFinish.id,
          woodName: defaultFinish.name,
          woodHex: defaultFinish.hex,
          dimensions: options.dimensions || product.dimensions,
          layoutLabel: options.layoutLabel || '',
          product,
        },
      ];
    });
  }, []);

  const updatePinnedFinish = useCallback((productId, swatch) => {
    if (!swatch) return;
    setItems((prev) =>
      prev.map((it) =>
        it.productId === productId
          ? {
              ...it,
              woodId: swatch.id,
              woodName: swatch.name,
              woodHex: swatch.hex,
            }
          : it
      )
    );
  }, []);

  const updatePinnedQuantity = useCallback((productId, quantity) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    setItems((prev) =>
      prev.map((it) => (it.productId === productId ? { ...it, quantity: safeQty } : it))
    );
  }, []);

  const removePinned = useCallback((productId) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const clearMoodboard = useCallback(() => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const openTourModal = useCallback((floorKey = 'g') => {
    setTourDefaultFloor(floorKey);
    setTourModalOpen(true);
  }, []);

  const openSpaceModal = useCallback((mode = 'office') => {
    setSpaceDefaultMode(mode);
    setSpaceModalOpen(true);
  }, []);

  const totalBudget = useMemo(
    () => items.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.quantity) || 1), 0),
    [items]
  );

  const totalUnits = useMemo(
    () => items.reduce((sum, it) => sum + (Number(it.quantity) || 1), 0),
    [items]
  );

  const harmonyReport = useMemo(() => {
    if (items.length === 0) {
      return {
        status: 'Empty',
        score: 0,
        message: 'Shortlist items from any floor to set bulk quantities, compare finishes side by side, and generate one consolidated quote.',
      };
    }
    if (items.length === 1) {
      return {
        status: 'Anchor Set',
        score: 100,
        message: `${items[0].woodName} selected for ${items[0].quantity || 1} unit${(items[0].quantity || 1) > 1 ? 's' : ''}. Add companion seating or storage to verify palette harmony.`,
      };
    }

    const uniqueFinishes = [...new Set(items.map((i) => i.woodName).filter(Boolean))];
    if (uniqueFinishes.length === 1) {
      return {
        status: 'Unified Spec',
        score: 98,
        message: `All ${items.length} lines share ${uniqueFinishes[0]}—ideal for streamlined batch production at Waluj MIDC.`,
      };
    }
    if (uniqueFinishes.length === 2) {
      return {
        status: 'Cohesive Contrast',
        score: 90,
        message: `Pairing ${uniqueFinishes.join(' + ')} creates clean architectural separation across work and storage zones.`,
      };
    }
    return {
      status: 'Multi-Material Mix',
      score: 78,
      message: `${uniqueFinishes.length} distinct finishes selected (${uniqueFinishes.slice(0, 3).join(', ')}). Review side by side before submitting BOQ.`,
    };
  }, [items]);

  return (
    <MoodboardContext.Provider
      value={{
        items,
        itemCount: items.length,
        totalUnits,
        totalBudget,
        harmonyReport,
        drawerOpen,
        setDrawerOpen,
        tourModalOpen,
        setTourModalOpen,
        tourDefaultFloor,
        openTourModal,
        spaceModalOpen,
        setSpaceModalOpen,
        spaceDefaultMode,
        openSpaceModal,
        isPinned,
        togglePin,
        updatePinnedFinish,
        updatePinnedQuantity,
        removePinned,
        clearMoodboard,
      }}
    >
      {children}
    </MoodboardContext.Provider>
  );
};

export const useMoodboard = () => {
  const ctx = useContext(MoodboardContext);
  if (!ctx) throw new Error('useMoodboard must be used within MoodboardProvider');
  return ctx;
};

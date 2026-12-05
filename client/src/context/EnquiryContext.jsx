import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const EnquiryContext = createContext(null);

const STORAGE_KEY = 'sf_enquiry_basket';

export const EnquiryProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product, options = {}) => {
    if (!product) return;
    const productId = product._id || product.slug;
    const hasCustomOptions = Boolean(
      options.finish || options.material || options.dimensions || options.customization || options.price
    );

    setItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.productId === productId);
      if (existingIdx !== -1) {
        if (hasCustomOptions) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            dimensions: options.dimensions || updated[existingIdx].dimensions,
            material: options.material || updated[existingIdx].material,
            finish: options.finish || updated[existingIdx].finish,
            customization: options.customization || updated[existingIdx].customization,
            estimatedPrice: options.price ?? updated[existingIdx].estimatedPrice,
            notes: options.notes || updated[existingIdx].notes,
          };
          toast.success('Updated finish & specs in enquiry basket');
          return updated;
        }
        toast.success('Product already in enquiry basket');
        return prev;
      }

      toast.success('Added to enquiry basket');
      return [
        ...prev,
        {
          productId,
          slug: product.slug || '',
          productName: product.name,
          productImage: product.images?.[0]?.url || `/images/products/${product.slug}.svg`,
          category: product.category?.name || product.categoryName || '',
          quantity: options.quantity || 1,
          dimensions: options.dimensions || (product.dimensions ? `${product.dimensions.length} × ${product.dimensions.width} × ${product.dimensions.height} ${product.dimensions.unit || 'mm'}` : ''),
          material: options.material || (Array.isArray(product.materials) ? product.materials[0] : ''),
          finish: options.finish || (Array.isArray(product.finishes) ? product.finishes[0] : ''),
          customization: options.customization || '',
          estimatedPrice: options.price ?? product.price ?? 0,
          notes: options.notes || '',
        },
      ];
    });
  }, []);

  const addMultipleItems = useCallback((entries = []) => {
    if (!entries.length) return;
    setItems((prev) => {
      const next = [...prev];
      let addedCount = 0;
      entries.forEach(({ product, options = {} }) => {
        if (!product) return;
        const productId = product._id || product.slug;
        const exists = next.some((item) => item.productId === productId);
        if (!exists) {
          addedCount += 1;
          next.push({
            productId,
            slug: product.slug || '',
            productName: product.name,
            productImage: product.images?.[0]?.url || `/images/products/${product.slug}.svg`,
            category: product.category?.name || product.categoryName || '',
            quantity: options.quantity || 1,
            dimensions: options.dimensions || '',
            material: options.material || '',
            finish: options.finish || '',
            customization: options.customization || '',
            estimatedPrice: options.price ?? product.price ?? 0,
            notes: options.notes || 'Added from Showroom Moodboard',
          });
        }
      });
      if (addedCount > 0) {
        toast.success(`Added ${addedCount} moodboard piece${addedCount > 1 ? 's' : ''} to quotation basket`);
      } else {
        toast.success('All moodboard pieces are already in your quotation basket');
      }
      return next;
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
    toast.success('Removed from enquiry basket');
  }, []);

  const updateItem = useCallback((productId, updates) => {
    setItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, ...updates } : item))
    );
  }, []);

  const clearBasket = useCallback(() => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const itemCount = items.length;

  return (
    <EnquiryContext.Provider
      value={{
        items,
        addItem,
        addMultipleItems,
        removeItem,
        updateItem,
        clearBasket,
        itemCount,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error('useEnquiry must be used within EnquiryProvider');
  return context;
};

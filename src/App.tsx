import React, { useState, useEffect, useRef } from 'react';
import { Search, User, Heart, ShoppingCart, ArrowRight, WandSparkles, Dices, Sparkles, X, Plus, Check, ChevronRight, SlidersHorizontal, Receipt, Minus, Trash2, Layers, ChevronDown, ChevronUp, Clock, ShieldCheck, Truck, Percent, Bookmark, CreditCard, Lock, RefreshCcw, Gift, History, TrendingUp, Loader2 } from 'lucide-react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';

const CATEGORIES = ['New Arrivals', 'Women', 'Men', 'Accessories', 'Sales'];

const COLOR_HEX_MAP = {
  'White': '#ffffff',
  'Black': '#111111',
  'Burgundy': '#5c0a1a',
  'Heather Gray': '#a6a6a6',
  'Navy': '#1e293b',
  'Dark Wash': '#1e3a8a',
  'Olive': '#4b5320',
  'Camel': '#c19a6b',
  'Mustard': '#d4af37',
  'Grey Plaid': '#9ca3af',
  'Beige': '#f5f5dc',
  'Light Blue': '#add8e6',
  'Silver': '#c0c0c0',
  'Brown': '#8b4513',
  'Charcoal': '#36454f',
  'Pink': '#ffc0cb'
};

const getAvailableColors = (mainColor) => {
  if (mainColor === 'Black') return ['Black', 'White', 'Heather Gray'];
  if (mainColor === 'White') return ['White', 'Black', 'Navy'];
  return [mainColor, 'Black', 'White'];
};

const SLOT_ABBR = { head: 'head', top: 'top', accessory: 'accessory', bottom: 'bottom', shoes: 'shoes' };
const SLOT_ORDER = ['head', 'top', 'accessory', 'bottom', 'shoes'];

const RPGSlotIcons = {
  head: () => <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fillOpacity="0.03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 text-gray-200"><path d="M6 14v-4a6 6 0 0 1 12 0v4" /><path d="M4 14h16v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3z" /><circle cx="12" cy="4" r="1.5" /></svg>,
  top: () => <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fillOpacity="0.03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 text-gray-200"><path d="M5 8l4-3h6l4 3v5h-3v8H8v-8H5z" /><path d="M10 5l2 3 2-3" /></svg>,
  accessory: () => <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fillOpacity="0.03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 text-gray-200"><circle cx="12" cy="14" r="5" /><path d="M12 5l-2.5 4.5h5z" /></svg>,
  bottom: () => <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fillOpacity="0.03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 text-gray-200"><path d="M7 5h10l1.5 15h-4.5l-2-8-2 8H5.5z" /><path d="M12 5v7" /></svg>,
  shoes: () => <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fillOpacity="0.03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 text-gray-200"><path d="M6 5v8l-2 4v3h6v-2l-2-4V5z" /><path d="M14 5v8l-1 4v3h6v-2l-3-4V5z" /></svg>
};

const VIBE_NAMES = [
  "เซ็ตสตรีทสุดคูล", 
  "เซ็ตคลาสสิกมินิมอล", 
  "เซ็ตโตเกียวดริฟท์", 
  "เซ็ตหรูหราดูแพง", 
  "เซ็ตเออร์เบินชิค"
];

const playEquipSound = () => {
  const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
  audio.volume = 0.4;
  audio.play().catch(e => console.log("Audio blocked:", e));
};

const THAI_DICT = {
  'เสื้อยืด': ['tee', 't-shirt', 'crewneck'],
  'เสื้อเชิ้ต': ['shirt', 'button', 'oxford', 'blouse'],
  'เสื้อคลุม': ['jacket', 'blazer', 'overshirt'],
  'เสื้อกันหนาว': ['sweater', 'hoodie', 'pullover', 'knit', 'sweatshirt'],
  'เสื้อแจ็คเก็ต': ['jacket'],
  'แจ็คเก็ต': ['jacket'],
  'ฮู้ด': ['hoodie'],
  'เบลเซอร์': ['blazer'],
  'สเวตเตอร์': ['sweater'],
  'เสื้อ': ['top', 'shirt', 'tee', 'blouse', 'sweater', 'hoodie', 'jacket', 'pullover'],
  'กางเกงยีนส์': ['jeans', 'denim'],
  'ยีนส์': ['jeans', 'denim'],
  'กางเกงขาสั้น': ['shorts'],
  'กางเกงขายาว': ['trousers', 'pants', 'sweatpants', 'bottom'],
  'กางเกงวอร์ม': ['sweatpants', 'fleece'],
  'สแล็ค': ['trousers', 'tailored'],
  'กางเกง': ['bottom', 'jeans', 'pants', 'trousers', 'sweatpants', 'denim'],
  'รองเท้าผ้าใบ': ['sneakers', 'canvas', 'trainers'],
  'รองเท้าแตะ': ['sandals', 'slides'],
  'รองเท้าหนัง': ['leather shoes', 'derbies', 'loafers', 'boots'],
  'รองเท้าบูท': ['boots', 'combat', 'chelsea'],
  'รองเท้า': ['shoes', 'sneakers', 'boots', 'loafers', 'flats', 'derbies'],
  'กระเป๋าสะพาย': ['crossbody'],
  'กระเป๋าถือ': ['tote'],
  'กระเป๋า': ['bag', 'crossbody', 'tote', 'accessory'],
  'หมวกแก๊ป': ['cap', 'baseball'],
  'หมวกไหมพรม': ['beanie', 'knit'],
  'หมวก': ['hat', 'cap', 'beanie', 'head'],
  'แว่นกันแดด': ['sunglasses', 'aviator', 'tinted'],
  'แว่นตา': ['glasses', 'sunglasses'],
  'แว่น': ['sunglasses', 'glasses', 'aviators', 'head'],
  'สร้อยคอ': ['necklace', 'choker', 'pendant'],
  'สร้อย': ['necklace', 'pendant', 'choker', 'accessory'],
  'กำไล': ['bracelet', 'cuff', 'accessory'],
  'ข้อมือ': ['bracelet', 'cuff', 'accessory'],
  'สีดำ': ['black', 'onyx', 'noir', 'midnight'],
  'ดำ': ['black', 'onyx', 'noir', 'midnight'],
  'สีขาว': ['white', 'ivory', 'cream'],
  'ขาว': ['white', 'ivory', 'cream'],
  'สีแดง': ['burgundy', 'crimson', 'rouge', 'rose', 'red'],
  'แดง': ['burgundy', 'crimson', 'rouge', 'rose', 'red'],
  'สีฟ้า': ['blue', 'azure', 'light blue'],
  'ฟ้า': ['blue', 'azure', 'light blue'],
  'สีน้ำเงิน': ['navy', 'indigo', 'dark wash', 'blue'],
  'น้ำเงิน': ['navy', 'indigo', 'dark wash', 'blue'],
  'สีเขียว': ['olive', 'khaki', 'green', 'drab'],
  'เขียว': ['olive', 'khaki', 'green', 'drab'],
  'สีเทา': ['gray', 'grey', 'charcoal', 'heather'],
  'เทา': ['gray', 'grey', 'charcoal', 'heather'],
  'สีน้ำตาล': ['brown', 'camel', 'beige'],
  'น้ำตาล': ['brown', 'camel', 'beige'],
  'สีเงิน': ['silver', 'metallic'],
  'เงิน': ['silver', 'metallic'],
  'สีเหลือง': ['mustard', 'amber', 'yellow'],
  'เหลือง': ['mustard', 'amber', 'yellow'],
  'สีชมพู': ['pink', 'rose'],
  'ชมพู': ['pink', 'rose'],
  'สีเบจ': ['beige', 'camel', 'cream'],
  'เบจ': ['beige', 'camel', 'cream'],
  'ผู้ชาย': ['men'],
  'ชาย': ['men', 'unisex'],
  'ผู้หญิง': ['women'],
  'หญิง': ['women', 'unisex'],
  'หนัง': ['leather'],
  'ไหมพรม': ['knit', 'cashmere', 'beanie'],
  'เครื่องประดับ': ['accessory', 'jewelry'],
};

const THAI_DICT_KEYS = Object.keys(THAI_DICT).sort((a, b) => b.length - a.length);

const getSearchTokens = (query) => {
  let q = query.toLowerCase();
  let matchedGroups = [];
  let tempQ = q;

  THAI_DICT_KEYS.forEach(thaiWord => {
    if (tempQ.includes(thaiWord)) {
      matchedGroups.push(THAI_DICT[thaiWord]);
      tempQ = tempQ.replace(new RegExp(thaiWord, 'g'), '');
    }
  });

  const englishWords = tempQ.match(/[a-z0-9]+/g);
  if (englishWords) {
    englishWords.forEach(word => {
        matchedGroups.push([word]);
    });
  }

  if (matchedGroups.length === 0 && q.trim() !== '') {
     matchedGroups.push([q]);
  }

  return matchedGroups;
};

const TRENDING_SEARCHES = ["Oversized Blazer", "Leather Jacket", "กางเกงยีนส์ผู้ชาย", "หมวกไหมพรมสีดำ", "รองเท้าบูทหนัง"];

export default function App() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const [currentView, setCurrentView] = useState('shop'); 
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('New Arrivals');
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const [dockItems, setDockItems] = useState<any>({ head: null, top: null, accessory: null, bottom: null, shoes: null });
  const [selectedSlots, setSelectedSlots] = useState<any>({ head: false, top: false, accessory: false, bottom: false, shoes: false });
  const [userLockedSlots, setUserLockedSlots] = useState<any>({ head: false, top: false, accessory: false, bottom: false, shoes: false });

  const [isSpinning, setIsSpinning] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isInputHovered, setIsInputHovered] = useState(false);
  
  // 2. วาง 2 บรรทัดที่เคยพัง ไว้ตรงนี้ครับ (เพิ่ม <any> ให้กับ useRef ด้วย)
  const [isInputFocused, setIsInputFocused] = useState(false);
  const mobileInputRef = useRef<any>(null);

  const [aiMessage, setAiMessage] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false); 
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  const [detailSize, setDetailSize] = useState('M');
  const [isDescExpanded, setIsDescExpanded] = useState(false); 
  const [openAccordion, setOpenAccordion] = useState<string | null>(null); 
  const [hoveredEquipProductId, setHoveredEquipProductId] = useState<any>(null);

  const [savedVibes, setSavedVibes] = useState<any[]>([]);
  const [expandedVibeId, setExpandedVibeId] = useState<any>(null); 
  const [expandedCartVibes, setExpandedCartVibes] = useState<any[]>([]);
  
  const [lastSpunSlots, setLastSpunSlots] = useState<any[]>([]);
  const [isManualOverride, setIsManualOverride] = useState(false);
  const [activeSpunSlots, setActiveSpunSlots] = useState<any[]>([]);

  const [isDockExpanded, setIsDockExpanded] = useState(true);
  const [sessionId, setSessionId] = useState('');
  const [masonryCols, setMasonryCols] = useState(4);
  const [visibleCount, setVisibleCount] = useState(24);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchQuery, setActiveSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<any[]>([]);
  const searchInputRef = useRef<any>(null);
  const searchContainerRef = useRef<any>(null);

  const [currentVibeName, setCurrentVibeName] = useState("");
  const [previousSpunItems, setPreviousSpunItems] = useState<any>({});

  // 🔴 States สำหรับระบบ Filter
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterSort, setFilterSort] = useState('recommended'); 
  const [filterPrice, setFilterPrice] = useState('all'); 
  const [filterColors, setFilterColors] = useState([]);

  // 🔴 States สำหรับ Prototype Announcement Banner
  const [showPrototypeBanner, setShowPrototypeBanner] = useState(true);
  const [isPrototypeBannerOpen, setIsPrototypeBannerOpen] = useState(false);
  const [prototypeLang, setPrototypeLang] = useState('en'); 

  // ระบบสลับภาษาอัตโนมัติสำหรับ Banner ด้านนอก
  useEffect(() => {
    if (!showPrototypeBanner || isPrototypeBannerOpen) return;
    
    const interval = setInterval(() => {
      setPrototypeLang(prev => prev === 'en' ? 'th' : 'en');
    }, 4000);

    return () => clearInterval(interval);
  }, [showPrototypeBanner, isPrototypeBannerOpen]);

  const prototypeContent = {
    en: {
      subtitle: "Design Concept",
      title: "Welcome to LE VIBE Prototype",
      desc: "This is a prototype website designed to test a new user experience, blending premium luxury with gamification for a unique shopping journey.",
      feat1_title: "Smart Personalization",
      feat1_desc: "We remember your behavior. Every search, click, and cart addition helps us understand your style. An automatic guest ID is created when you enter (similar to Shopee), allowing us to serve tailored recommendations and maximize your shopping experience.",
      feat2_title: "Fit Check & Try On",
      feat2_desc: "Bringing the 'Fit Check' and 'Try On' concepts to life. We know you don't just want to buy a single item; dressing up is about creating a 'Complete Look' that perfectly aligns with today's trends.",
      feat3_title: "Gamified Experience",
      feat3_desc: "Combining the charm of online dress-up games with shopping. Enjoy mixing and matching clothes, seeing how outfits come together, and finding new inspiration. We make shopping fun, addictive, and increase the time you spend on our platform.",
      btn: "Start Exploring"
    },
    th: {
      subtitle: "Design Concept",
      title: "ยินดีต้อนรับสู่เว็บตัวอย่าง LE VIBE",
      desc: "นี่คือเว็บไซต์ Prototype ที่ใช้ทดสอบประสบการณ์ผู้ใช้งานรูปแบบใหม่ โดยผสานความพรีเมียมเข้ากับความสนุก (Gamification) เพื่อสร้างการช้อปปิ้งที่ไม่เหมือนใคร",
      feat1_title: "Smart Personalization (รู้ใจทุกสไตล์)",
      feat1_desc: "เราจดจำทุกพฤติกรรมของคุณ ไม่ว่าจะค้นหา คลิกดู หรือหยิบใส่ตะกร้า สไตล์ไหนที่คุณชอบ เราจะนำมาให้เห็นบ่อยๆ ทันทีที่เข้าเว็บ ระบบจะสร้างไอดีให้คุณอัตโนมัติแม้ไม่ได้ล็อกอิน (คล้าย Shopee) เพื่อให้เราเสิร์ฟของที่ถูกใจ และเพิ่มโอกาสในการช้อปปิ้งที่ตรงจุดที่สุด",
      feat2_title: "Fit Check & Try On (ลองให้เป๊ะ แมทช์ให้ปัง)",
      feat2_desc: "นำไอเดีย Fit Check และ Try On มาทำให้จับต้องได้จริง เพราะเรารู้ว่าคุณไม่ได้แค่อยากซื้อเสื้อผ้าชิ้นเดียว แต่การแต่งตัวคือการสร้าง 'Complete Look' ที่คอมพลีทและตอบโจทย์เทรนด์ยุคนี้",
      feat3_title: "Gamified Experience (ช้อปสนุกเหมือนเล่นเกม)",
      feat3_desc: "หยิบเอาเสน่ห์ของเกมแต่งตัวที่คุณคุ้นเคย มาผสมผสานกับการช้อปปิ้ง ให้คุณสนุกกับการจับคู่เสื้อผ้า ได้เห็นภาพรวมของชุดที่เข้ากัน สร้างแรงบันดาลใจใหม่ๆ ทำให้การเลือกซื้อเสื้อผ้ากลายเป็นเรื่องสนุกจนอยากเล่นต่อ และใช้เวลาอยู่กับแพลตฟอร์มของเรานานยิ่งขึ้น",
      btn: "เริ่มต้นสัมผัสประสบการณ์"
    }
  };
  const promoText = prototypeContent[prototypeLang];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://musealice05-levibe-backend.hf.space/api/products');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setIsLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let currentSession = localStorage.getItem('levibe_session');
    if (!currentSession) {
      currentSession = 'session-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('levibe_session', currentSession);
    }
    setSessionId(currentSession);

    const savedRecents = localStorage.getItem('levibe_recent_searches');
    if (savedRecents) {
      try { setRecentSearches(JSON.parse(savedRecents)); } catch (e) {}
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trackUserAction = async (actionType, productName = null, query = null) => {
    if (!sessionId) return;
    try {
      await fetch('https://musealice05-levibe-backend.hf.space/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'session-id': sessionId },
        body: JSON.stringify({ action_type: actionType, product_name: productName, search_query: query })
      });
    } catch (e) {
      console.error("Tracking error:", e);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setMasonryCols(4);
      else if (window.innerWidth >= 1024) setMasonryCols(3);
      else if (window.innerWidth >= 640) setMasonryCols(2);
      else setMasonryCols(2);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setVisibleCount(24);
  }, [activeCategory, activeSearchQuery, filterSort, filterPrice, filterColors]);

  useEffect(() => {
    if (!showNotification) return;
    const hideTimer = setTimeout(() => setShowNotification(false), 4000);
    return () => clearTimeout(hideTimer);
  }, [showNotification]);

  const executeSearch = (query) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    let updatedRecents = [trimmedQuery, ...recentSearches.filter(q => q !== trimmedQuery)].slice(0, 5);
    setRecentSearches(updatedRecents);
    localStorage.setItem('levibe_recent_searches', JSON.stringify(updatedRecents));

    setActiveSearchQuery(trimmedQuery);
    setSearchQuery(trimmedQuery);
    setIsSearchFocused(false);
    
    setActiveCategory('New Arrivals'); 
    if (currentView !== 'shop') setCurrentView('shop');
    
    trackUserAction("search", null, trimmedQuery);
    if (searchInputRef.current) searchInputRef.current.blur();
  };

  const removeRecentSearch = (e, queryToRemove) => {
    e.stopPropagation();
    const updatedRecents = recentSearches.filter(q => q !== queryToRemove);
    setRecentSearches(updatedRecents);
    localStorage.setItem('levibe_recent_searches', JSON.stringify(updatedRecents));
  };

  const clearSearch = () => {
    setSearchQuery("");
    setActiveSearchQuery("");
    if (searchInputRef.current) searchInputRef.current.focus();
  };

  const handleProductClick = (product) => {
    trackUserAction("view", product.name);
    
    setSelectedProduct(product);
    setDetailSize(product.size);
    setIsDescExpanded(false); 
    setOpenAccordion(null); 
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e, product) => {
    e?.stopPropagation();
    trackUserAction("cart", product.name);
    
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === detailSize && !item.type);
      if (existing) {
        return prev.map(item => (item.id === product.id && item.selectedSize === detailSize && !item.type) ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, selectedSize: detailSize || product.size }];
    });
    setAiMessage(`เพิ่มสินค้าลงตะกร้าแล้ว`);
    setShowNotification(true);
  };

  const handleAddDockToCart = (isFullSetAction = false) => {
    const itemsToAdd = Object.keys(dockItems)
      .filter(slot => dockItems[slot] && (isFullSetAction || selectedSlots[slot]))
      .map(slot => dockItems[slot]);

    if (itemsToAdd.length === 0) return;

    if (isFullSetAction) {
       const vibeItems = itemsToAdd.map(item => ({ ...item, selectedSize: item.size || 'M', quantity: 1 }));
       const nameToUse = currentVibeName || VIBE_NAMES[Math.floor(Math.random() * VIBE_NAMES.length)];
       const newVibe = {
          id: `vibe-${Date.now()}`,
          type: 'vibe',
          name: nameToUse,
          items: vibeItems,
          quantity: 1
       };
       setCartItems(prev => [...prev, newVibe]);
       setSelectedSlots(prev => {
          const next = { ...prev };
          Object.keys(SLOT_ABBR).forEach(slot => {
             if(dockItems[slot]) next[slot] = true;
          });
          return next;
       });
       
       setShowSummary(false);
       setAiMessage(`เพิ่ม ${nameToUse} ลงตะกร้าแล้ว`);
       setShowNotification(true);
    } else {
       setCartItems(prev => {
         let newCart = [...prev];
         itemsToAdd.forEach(prod => {
           const existing = newCart.find(item => item.id === prod.id && item.selectedSize === prod.size && !item.type);
           if (existing) existing.quantity += 1;
           else newCart.push({ ...prod, quantity: 1, selectedSize: prod.size || 'M' });
         });
         return newCart;
       });
       setShowSummary(false);
       setAiMessage(`เพิ่มสินค้าที่เลือกลงตะกร้าแล้ว`);
       setShowNotification(true);
    }
  };

  const addToMixMatch = (e, product) => {
    e?.stopPropagation();
    playEquipSound(); 
    setIsManualOverride(true);
    setCurrentVibeName(""); 
    setPreviousSpunItems({});
    setDockItems(prev => ({ ...prev, [product.slot]: product }));
    setSelectedSlots(prev => ({ ...prev, [product.slot]: true }));
    setUserLockedSlots(prev => ({ ...prev, [product.slot]: true }));
    
    setAiMessage(`ติดตั้ง ${product.slot.toUpperCase()} แล้ว`);
    setShowNotification(true);
    setHoveredEquipProductId(null); 
    setIsDockExpanded(true);
  };

  const toggleSlotSelection = (slot) => {
    if (!dockItems[slot]) return;
    setIsManualOverride(true);
    setCurrentVibeName(""); 
    setPreviousSpunItems({});
    
    setSelectedSlots(prev => {
      const next = { ...prev, [slot]: !prev[slot] };
      setUserLockedSlots(next); 
      return next;
    });
  };

  const clearSlot = (e, slot) => {
    e.stopPropagation();
    setIsManualOverride(true);
    setCurrentVibeName(""); 
    setPreviousSpunItems({});
    setDockItems(prev => ({ ...prev, [slot]: null }));
    setSelectedSlots(prev => ({ ...prev, [slot]: false }));
    setUserLockedSlots(prev => ({ ...prev, [slot]: false }));
  };

  const handlePromptChange = (e) => {
    setAiPrompt(e.target.value);
    setPreviousSpunItems({});
  };

  const saveCurrentVibe = () => {
    const currentItems = Object.values(dockItems).filter(item => item !== null);
    if (currentItems.length < 2) {
      setAiMessage("ต้องมีสินค้าอย่างน้อย 2 ชิ้นเพื่อบันทึกเซ็ต");
      setShowNotification(true);
      return;
    }
    const nameToUse = currentVibeName || VIBE_NAMES[Math.floor(Math.random() * VIBE_NAMES.length)];
    const newVibe = { id: Date.now(), name: nameToUse, items: currentItems };
    setSavedVibes(prev => [newVibe, ...prev]);
    setAiMessage(`บันทึก: ${nameToUse}`);
    setShowNotification(true);
  };

  const loadVibeToDock = (vibeItems, vibeName = "") => {
    setIsManualOverride(true);
    setLastSpunSlots([]);
    setPreviousSpunItems({});
    const newDock = { head: null, top: null, accessory: null, bottom: null, shoes: null };
    const newSelected = { head: false, top: false, accessory: false, bottom: false, shoes: false };
    vibeItems.forEach(item => {
      newDock[item.slot] = item;
      newSelected[item.slot] = true;
    });
    setDockItems(newDock);
    setSelectedSlots(newSelected);
    setUserLockedSlots(newSelected); 
    setCurrentVibeName(vibeName); 
    setAiMessage(`ติดตั้งเซ็ตเรียบร้อย`);
    setShowNotification(true);
    setCurrentView('shop'); 
    setIsDockExpanded(true);
  };

  const spinGacha = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setShowNotification(false);
    setShowSummary(false); 
    
    let slotsToSpin = Object.keys(SLOT_ABBR).filter(slot => !userLockedSlots[slot]);
    if (slotsToSpin.length === 0) {
        slotsToSpin = Object.keys(SLOT_ABBR);
        setUserLockedSlots({ head: false, top: false, accessory: false, bottom: false, shoes: false });
    }
    setActiveSpunSlots(slotsToSpin); 

    const interval = setInterval(() => {
      setDockItems(prev => {
        const next = { ...prev };
        slotsToSpin.forEach(slot => {
            const slotProducts = products.filter(p => p.slot === slot);
            if (slotProducts.length > 0) {
                next[slot] = slotProducts[Math.floor(Math.random() * slotProducts.length)];
            }
        });
        return next;
      });
    }, 80);

    try {
        const targetGender = activeCategory === 'Men' ? 'Men' : 'Women';
        const lockedItems = {};
        Object.keys(SLOT_ABBR).forEach(slot => {
          if (userLockedSlots[slot] && dockItems[slot]) {
            lockedItems[slot] = dockItems[slot].id;
          }
        });

        const isReroll = Object.keys(previousSpunItems).length > 0;
        const excludeItems = {};
        if (isReroll) {
            slotsToSpin.forEach(slot => {
               if (previousSpunItems[slot]) excludeItems[slot] = previousSpunItems[slot];
            });
        }
        const randomSeed = isReroll ? Math.floor(Math.random() * 10000) : null;

        const response = await fetch('https://musealice05-levibe-backend.hf.space/api/spin-gacha', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'session-id': sessionId },
            body: JSON.stringify({ 
              target_gender: targetGender, 
              vibe_hint: aiPrompt,
              locked_items: lockedItems,
              exclude_items: excludeItems,
              random_seed: randomSeed
            })
        });
        
        if (!response.ok) throw new Error("AI Backend Error");
        const aiData = await response.json();

        setTimeout(() => {
          clearInterval(interval);
          setIsSpinning(false);
          setLastSpunSlots(slotsToSpin);
          setIsManualOverride(false);
          setActiveSpunSlots([]);

          const newDock = { ...dockItems };
          const newSelected = { ...selectedSlots }; 
          
          if (slotsToSpin.includes('top') && aiData.top_id) { newDock.top = products.find(p=>p.id === aiData.top_id) || null; }
          if (slotsToSpin.includes('bottom') && aiData.bottom_id) { newDock.bottom = products.find(p=>p.id === aiData.bottom_id) || null; }
          if (slotsToSpin.includes('shoes') && aiData.shoes_id) { newDock.shoes = products.find(p=>p.id === aiData.shoes_id) || null; }
          if (slotsToSpin.includes('accessory')) {
             if (aiData.accessory_id) { newDock.accessory = products.find(p=>p.id === aiData.accessory_id) || null; } 
             else { newDock.accessory = null; }
          }
          if (slotsToSpin.includes('head')) {
             if (aiData.head_id) { newDock.head = products.find(p=>p.id === aiData.head_id) || null; } 
             else { newDock.head = null; }
          }

          const newPreviousSpun = { ...previousSpunItems };
          slotsToSpin.forEach(slot => {
              if (newDock[slot]) newPreviousSpun[slot] = newDock[slot].id;
          });
          setPreviousSpunItems(newPreviousSpun);

          Object.keys(SLOT_ABBR).forEach(slot => {
             newSelected[slot] = !!newDock[slot];
          });

          setDockItems(newDock);
          setSelectedSlots(newSelected); 
          
          const aiName = aiData.vibe_name;
          const cleanName = aiName.replace("✨ สุ่มได้ชุดเซต: ", "").trim();
          setCurrentVibeName(cleanName); 
          setAiMessage(aiName); 
          setShowNotification(true);
        }, 500); 

    } catch (error) {
        console.error("Gacha failed:", error);
        clearInterval(interval);
        setIsSpinning(false);
        setAiMessage("✨ เกิดข้อผิดพลาด กรุณาลองใหม่...");
        setShowNotification(true);
    }
  };

  const updateCartQuantity = (id, delta, selectedSize, type, parentVibeId = null) => {
    setCartItems(prev => prev.map(item => {
      if (parentVibeId && item.type === 'vibe' && item.id === parentVibeId) {
         const newSubItems = item.items.map(sub => {
            if (sub.id === id && sub.selectedSize === selectedSize) {
               return { ...sub, quantity: Math.max(0, (sub.quantity || 1) + delta) };
            }
            return sub;
         }).filter(sub => sub.quantity > 0);
         if (newSubItems.length === 0) return null; 
         return { ...item, items: newSubItems };
      }
      if (!parentVibeId && item.id === id && item.selectedSize === selectedSize && !item.type) {
         const newQ = item.quantity + delta;
         if (newQ <= 0) return null;
         return { ...item, quantity: newQ };
      }
      return item;
    }).filter(Boolean));
  };

  const removeCartItem = (id, selectedSize, type, parentVibeId = null) => {
    setCartItems(prev => prev.map(item => {
       if (type === 'vibe-whole' && item.id === id) return null; 
       if (parentVibeId && item.type === 'vibe' && item.id === parentVibeId) {
          const newSubItems = item.items.filter(sub => !(sub.id === id && sub.selectedSize === selectedSize));
          if (newSubItems.length === 0) return null;
          return { ...item, items: newSubItems };
       }
       if (type === 'single' && item.id === id && item.selectedSize === selectedSize && !item.type) {
          return null;
       }
       return item;
    }).filter(Boolean));
  };

  const toggleWishlist = (e, productId) => {
    e?.stopPropagation();
    setWishlist((prev) => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const toggleExpandCartVibe = (vibeId) => {
     setExpandedCartVibes(prev => prev.includes(vibeId) ? prev.filter(id => id !== vibeId) : [...prev, vibeId]);
  };

  // 🔴 1. Filter Logic & Options
  const availableColors = [...new Set(products.map(p => p.color))].filter(Boolean);

  const clearFilters = () => {
    setFilterSort('recommended');
    setFilterPrice('all');
    setFilterColors([]);
  };

  const toggleColorFilter = (color) => {
    setFilterColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  const activeFilterCount = (filterSort !== 'recommended' ? 1 : 0) + 
                            (filterPrice !== 'all' ? 1 : 0) + 
                            (filterColors.length > 0 ? 1 : 0);

  // 🔴 2. Base Filtering (Category & Search)
  let filteredProducts = products;
  if (activeCategory !== 'New Arrivals') {
     filteredProducts = products.filter(p => {
        if (activeCategory === 'Women') return p.gender === 'Women' || p.gender === 'Unisex';
        if (activeCategory === 'Men') return p.gender === 'Men' || p.gender === 'Unisex';
        if (activeCategory === 'Accessories') return p.slot === 'accessory' || p.slot === 'head';
        if (activeCategory === 'Sales') return !!p.originalPrice;
        return true;
     });
  }

  if (activeSearchQuery.trim() !== '') {
    const searchGroups = getSearchTokens(activeSearchQuery);
    filteredProducts = filteredProducts.filter(p => {
      const pStr = `${p.name} ${p.description} ${p.color} ${p.slot} ${p.gender} ${p.label || ''}`.toLowerCase();
      return searchGroups.every(group => group.some(term => pStr.includes(term)));
    });
  }

  // 🔴 3. Apply Custom Filters (Price & Colors)
  if (filterPrice !== 'all') {
    filteredProducts = filteredProducts.filter(p => {
        if (filterPrice === 'under-1500') return p.price < 1500;
        if (filterPrice === '1500-3000') return p.price >= 1500 && p.price <= 3000;
        if (filterPrice === 'over-3000') return p.price > 3000;
        return true;
    });
  }

  if (filterColors.length > 0) {
    filteredProducts = filteredProducts.filter(p => filterColors.includes(p.color));
  }

  // 🔴 4. Apply Sorting
  const getGenderWeight = (gender, activeCat) => {
      if (activeCat === 'Women') return gender === 'Women' ? 1 : 2;
      if (activeCat === 'Men') return gender === 'Men' ? 1 : 2;
      if (gender === 'Women') return 1;
      if (gender === 'Men') return 2;
      return 3; 
  };
  const getSubCategoryWeight = (product) => {
      const n = product.name.toLowerCase();
      if (product.slot === 'top') return 1; 
      if (product.slot === 'bottom') return 2; 
      if (product.slot === 'shoes') return 3; 
      if (product.slot === 'accessory' && (n.includes('bag') || n.includes('tote') || n.includes('crossbody'))) return 4;
      if (product.slot === 'head' && (n.includes('hat') || n.includes('cap') || n.includes('beanie'))) return 5;
      if (product.slot === 'head' && (n.includes('sunglass') || n.includes('aviator') || n.includes('glass'))) return 6;
      if (product.slot === 'accessory' && (n.includes('necklace') || n.includes('pendant') || n.includes('choker') || n.includes('bracelet') || n.includes('cuff'))) return 7;
      return 8; 
  };

  const displayedProducts = [...filteredProducts].sort((a, b) => {
      if (filterSort === 'price-asc') return a.price - b.price;
      if (filterSort === 'price-desc') return b.price - a.price;

      // Default 'recommended' sort
      const genderWeightA = getGenderWeight(a.gender, activeCategory);
      const genderWeightB = getGenderWeight(b.gender, activeCategory);
      if (genderWeightA !== genderWeightB) return genderWeightA - genderWeightB;
      
      const catWeightA = getSubCategoryWeight(a);
      const catWeightB = getSubCategoryWeight(b);
      if (catWeightA !== catWeightB) return catWeightA - catWeightB;

      return a.id - b.id;
  });

  const currentlyVisibleProducts = displayedProducts.slice(0, visibleCount);

  // Cart / Dock calculations
  const selectedTotal = Object.keys(dockItems).reduce((sum, slot) => sum + (dockItems[slot] && selectedSlots[slot] ? dockItems[slot].price : 0), 0);
  const totalSlotsCount = Object.keys(dockItems).filter(slot => dockItems[slot]).length;
  const selectedCount = Object.keys(dockItems).filter(slot => dockItems[slot] && selectedSlots[slot]).length;
  const isFullSet = selectedCount === totalSlotsCount && totalSlotsCount > 1;
  const finalSetPrice = isFullSet ? Math.floor(selectedTotal * 0.75) : selectedTotal;
  const dockTotal = Object.keys(dockItems).reduce((sum, slot) => sum + (dockItems[slot] ? dockItems[slot].price : 0), 0);
  const fullSetPotentialPrice = Math.floor(dockTotal * 0.75);

  const lookbookGridItems = [];
  if (currentView === 'lookbook') {
    savedVibes.forEach(vibe => {
      if (expandedVibeId === vibe.id) {
        lookbookGridItems.push({ type: 'vibe-header', vibe, staggerIndex: 0 });
        const sortedItems = [...vibe.items].sort((a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot));
        sortedItems.forEach((item, idx) => {
          lookbookGridItems.push({ type: 'vibe-item', item, vibe, staggerIndex: idx + 1 });
        });
      } else {
        lookbookGridItems.push({ type: 'vibe-album', vibe });
      }
    });
    products.filter(p => wishlist.includes(p.id)).forEach(product => {
      lookbookGridItems.push({ type: 'wishlist-item', product });
    });
  }

  const getSuggestions = () => {
     if (!searchQuery.trim()) return [];
     const queryLower = searchQuery.toLowerCase();
     let matches = products.map(p => p.name).filter(name => name.toLowerCase().includes(queryLower));
     if (matches.length === 0) {
        const searchGroups = getSearchTokens(searchQuery);
        const suggestedProducts = products.filter(p => {
          const pStr = `${p.name} ${p.description} ${p.color} ${p.slot} ${p.gender}`.toLowerCase();
          return searchGroups.every(group => group.some(term => pStr.includes(term)));
        });
        matches = suggestedProducts.map(p => p.name);
     }
     return [...new Set(matches)].slice(0, 5).map(name => name.length > 30 ? name.substring(0, 30) + '...' : name);
  };
  const currentSuggestions = getSuggestions();

  const renderMasonryColumns = () => {
    const cols = Array.from({ length: masonryCols }, () => []);
    currentlyVisibleProducts.forEach((product, index) => {
      if (product) cols[index % masonryCols].push(product);
    });

    return cols.map((colProducts, colIndex) => (
      <div key={`col-${colIndex}`} className="flex flex-col gap-3 md:gap-6 w-full">
        {colProducts.map((product) => {
          const isHoveringEquip = hoveredEquipProductId === product.id;
          return (
            <article key={product.id} className="group cursor-pointer flex flex-col" onClick={() => handleProductClick(product)}>
              <div className="relative rounded-sm overflow-hidden bg-gray-50 mb-3">
                {product.discountTag && (
                   <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full z-10 shadow-sm flex items-center justify-center">
                      <span className="text-[10px] font-black uppercase tracking-wider leading-none pt-[1px]">{product.discountTag}</span>
                   </div>
                )}
                
                <img src={product.image} alt={product.name} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <button onClick={(e) => toggleWishlist(e, product.id)} className={`absolute top-4 right-4 p-2 bg-white/60 backdrop-blur-md rounded-full shadow-sm transition-opacity opacity-100`}>
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-700'}`} strokeWidth={1.5} />
                </button>
                
                <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
                  <button onClick={(e) => handleAddToCart(e, product)} className="group/bag flex items-center justify-start h-11 w-11 hover:w-[130px] bg-black text-white rounded-full transition-all duration-500 shadow-md overflow-hidden relative">
                     <div className="w-11 h-11 flex items-center justify-center shrink-0 relative z-20"><ShoppingCart className="w-4 h-4" strokeWidth={2} /></div>
                     <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover/bag:opacity-100 transition-opacity duration-400 delay-100 pl-1 pr-4">Add to Cart</span>
                  </button>
                  
                  <motion.button 
                    onMouseEnter={() => setHoveredEquipProductId(product.id)}
                    onMouseLeave={() => setHoveredEquipProductId(null)}
                    onClick={(e) => addToMixMatch(e, product)} 
                    className="group/equip flex items-center justify-start h-11 w-11 hover:w-[135px] border border-black bg-white rounded-full transition-all duration-500 shadow-sm overflow-hidden relative"
                    whileHover={{ borderColor: '#a88922', boxShadow: '0 0 15px 0 rgba(168, 137, 34, 0.3)' }}
                  >
                     <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#a88922]/10 to-transparent z-0" initial={{ x: '-100%' }} animate={isHoveringEquip ? { x: '100%' } : { x: '-100%' }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }} />
                     <motion.div animate={{ scale: hoveredEquipProductId === selectedProduct?.id ? 1.4 : 1, rotate: hoveredEquipProductId === selectedProduct?.id ? 90 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 10 }} className="w-11 h-11 flex items-center justify-center shrink-0 relative z-20">
                       <Plus className={`w-4 h-4 transition-colors duration-300 ${isHoveringEquip ? 'text-[#a88922]' : 'text-gray-900'}`} strokeWidth={2.5} />
                     </motion.div>
                     <span className={`whitespace-nowrap text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover/equip:opacity-100 transition-all duration-400 delay-100 pl-1 pr-4 relative z-10 ${isHoveringEquip ? 'text-[#a88922]' : 'text-gray-900'}`}>Equip Item</span>
                  </motion.button>
                </div>
              </div>
              <div className="px-1">
                <div className="flex justify-between items-start mb-1.5 mt-2">
                   <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">{product.gender}</span>
                   {product.label && <span className="text-[9px] text-[#a88922] font-bold uppercase tracking-widest bg-[#a88922]/10 px-2 py-0.5 rounded-sm">{product.label}</span>}
                </div>
                <h3 className="text-base md:text-lg font-normal text-gray-900 tracking-tight leading-snug">{product.name}</h3>
                <div className="flex items-end gap-2 mt-1">
                  <p className={`text-sm font-semibold tracking-wide ${product.originalPrice ? 'text-red-600' : 'text-gray-500'}`}>฿{product.price.toLocaleString()}</p>
                  {product.originalPrice && <p className="text-[11px] font-medium text-gray-400 line-through mb-px">฿{product.originalPrice.toLocaleString()}</p>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    ));
  };

  const staggerContainer = { hidden: { height: 0, opacity: 0 }, visible: { height: 'auto', opacity: 1, transition: { height: { duration: 0.4, ease: "easeOut" }, staggerChildren: 0.15 } } };
  const staggerItem = { hidden: { y: -20, opacity: 0, scale: 0.95 }, visible: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 20 } } };
  const lookbookDropInVariants = { hidden: { y: -15, opacity: 0, scale: 0.98 }, visible: (custom) => ({ y: 0, opacity: 1, scale: 1, transition: { delay: custom * 0.12, type: "spring", stiffness: 250, damping: 25 } }) };

  // 🔴 Apple Style Bento Grid Animations
  const bentoContainer = { 
    hidden: { opacity: 0 }, 
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } } 
  };
  const bentoCard = { 
    hidden: { y: 60, opacity: 0, scale: 0.95 }, 
    visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } 
  };

  // 🔴 แก้ไข pushClass ให้ทำงานดันจอเฉพาะตอนเปิด Cart (isCartOpen) และดันด้วยระยะ 560px
  const pushClass = isCartOpen ? "-translate-x-full md:-translate-x-[560px]" : "translate-x-0";
  // ปรับให้ใช้ transition-all เพื่อให้ตอนปิด/เปิด Banner ขยับตัว Top อย่างสมูท
  const transitionClass = "transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  const cartTotalItems = cartItems.reduce((total, item) => item.type === 'vibe' ? total + item.items.reduce((s, sub) => s + (sub.quantity || 1), 0) * (item.quantity || 1) : total + item.quantity, 0);
  const cartRawTotal = cartItems.reduce((total, item) => item.type === 'vibe' ? total + item.items.reduce((s, sub) => s + ((sub.originalPrice || sub.price) * (sub.quantity || 1)), 0) * (item.quantity || 1) : total + ((item.originalPrice || item.price) * item.quantity), 0);
  const cartItemDiscounts = cartItems.reduce((total, item) => item.type === 'vibe' ? total + item.items.reduce((s, sub) => s + (sub.originalPrice ? (sub.originalPrice - sub.price) * (sub.quantity || 1) : 0), 0) * (item.quantity || 1) : total + (item.originalPrice ? (item.originalPrice - item.price) * item.quantity : 0), 0);
  const cartVibeDiscounts = cartItems.reduce((total, item) => {
    if (item.type === 'vibe') {
      const itemCurrentTotal = item.items.reduce((s, sub) => s + (sub.price * (sub.quantity || 1)), 0);
      return total + (itemCurrentTotal - Math.floor(itemCurrentTotal * 0.75)) * (item.quantity || 1);
    }
    return total;
  }, 0);
  const cartFinalTotal = cartRawTotal - cartItemDiscounts - cartVibeDiscounts;

  if (isLoadingProducts) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black font-sans uppercase tracking-[0.2em] font-black">
         <Loader2 size={32} className="animate-spin mb-4" strokeWidth={1.5} />
         <p>Loading LE VIBE Catalog...</p>
      </div>
    );
  }

  return (
    <div 
      className="overflow-x-hidden bg-white text-gray-900 antialiased selection:bg-gray-100 min-h-screen relative pb-40"
      style={{ fontFamily: "'Sukhumvit Set', 'Kanit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}
    >
      
      {/* 🔴 PROTOTYPE ANNOUNCEMENT BANNER - Typography Focused */}
      <AnimatePresence>
        {showPrototypeBanner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-0 left-0 w-full z-[70] bg-[#f5f5f7] text-gray-900 border-b border-gray-200 flex items-center justify-center cursor-pointer transition-colors hover:bg-gray-200"
            onClick={() => setIsPrototypeBannerOpen(!isPrototypeBannerOpen)}
          >
            <div className="flex items-center justify-center w-full relative px-10">
              
              {/* แอนิเมชันสลับข้อความ - ไร้ไอคอน เน้นตัวหนังสือเพียวๆ */}
              <div className="relative overflow-hidden h-5 flex-1 max-w-[280px] sm:max-w-[450px] flex items-center justify-center">
                 <AnimatePresence mode="wait">
                    <motion.span
                       key={prototypeLang + (isPrototypeBannerOpen ? '-open' : '-closed')}
                       initial={{ y: 20, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       exit={{ y: -20, opacity: 0 }}
                       transition={{ duration: 0.4, ease: "easeInOut" }}
                       className="absolute text-[9.5px] md:text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] whitespace-nowrap text-center text-gray-900"
                    >
                       {prototypeLang === 'en' 
                         ? (isPrototypeBannerOpen ? 'Close Design Concept Details' : 'LE VIBE Prototype: Discover the Ideas Behind This Design')
                         : (isPrototypeBannerOpen ? 'ปิดรายละเอียดแนวคิดการออกแบบ' : 'แนวคิดต้นแบบ LE VIBE: ค้นพบไอเดียเบื้องหลังการออกแบบ')
                       }
                    </motion.span>
                 </AnimatePresence>
              </div>

              {isPrototypeBannerOpen ? <ChevronUp size={12} className="ml-1 md:ml-2 shrink-0 text-gray-400" /> : <ChevronDown size={12} className="ml-1 md:ml-2 shrink-0 text-gray-400" />}

              {/* 🔴 Close Banner Button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPrototypeBanner(false);
                  setIsPrototypeBannerOpen(false);
                }}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 transition-colors p-1 rounded-full hover:bg-black/5"
              >
                <X size={14} strokeWidth={2.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔴 PROTOTYPE EXPANDED PANEL - Solid White Bento Grid (Apple Style) */}
      <AnimatePresence>
        {showPrototypeBanner && isPrototypeBannerOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[36px] left-0 w-full h-[calc(100vh-36px)] z-[68] bg-white overflow-y-auto hide-scrollbar"
          >
            <div className="max-w-[1200px] mx-auto p-6 sm:p-10 md:p-16 relative min-h-full">
               
               {/* ปุ่มสลับภาษา (Manual Toggle) */}
               <div className="absolute top-6 right-6 md:top-12 md:right-12 z-20">
                  <div className="flex gap-4">
                     <button onClick={(e) => { e.stopPropagation(); setPrototypeLang('en'); }} className={`text-[11px] font-bold uppercase tracking-widest transition-colors duration-300 hover:text-black ${prototypeLang === 'en' ? 'text-black border-b-[1.5px] border-black pb-1' : 'text-gray-400'}`}>EN</button>
                     <button onClick={(e) => { e.stopPropagation(); setPrototypeLang('th'); }} className={`text-[11px] font-bold uppercase tracking-widest transition-colors duration-300 hover:text-black ${prototypeLang === 'th' ? 'text-black border-b-[1.5px] border-black pb-1' : 'text-gray-400'}`}>TH</button>
                  </div>
               </div>

               {/* Bento Grid Layout */}
               <motion.div 
                  variants={bentoContainer} 
                  initial="hidden" 
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-8 pb-32"
               >
                  {/* Intro Section - Col Span Full */}
                  <motion.div variants={bentoCard} className="col-span-1 md:col-span-3 flex flex-col justify-end pt-8 pb-6 md:pb-12 pr-12 md:pr-0">
                     <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-semibold tracking-tighter text-black leading-[1.05]">{promoText.title}</h2>
                     <p className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl text-[#86868b] font-medium max-w-3xl leading-relaxed">{promoText.desc}</p>
                  </motion.div>

                  {/* Feature 1: Smart Personalization - Large Square */}
                  <motion.div variants={bentoCard} className="col-span-1 md:col-span-2 bg-[#f5f5f7] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between min-h-[350px] md:min-h-[450px]">
                     <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-black max-w-sm leading-[1.1]">{promoText.feat1_title}</h3>
                     <p className="text-sm md:text-lg text-[#86868b] font-medium mt-16 max-w-xl leading-relaxed">{promoText.feat1_desc}</p>
                  </motion.div>

                  {/* Feature 2: Fit Check - Tall Rectangle */}
                  <motion.div variants={bentoCard} className="col-span-1 bg-[#f5f5f7] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between min-h-[350px] md:min-h-[450px]">
                     <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-black leading-[1.1]">{promoText.feat2_title}</h3>
                     <p className="text-sm md:text-lg text-[#86868b] font-medium mt-16 leading-relaxed">{promoText.feat2_desc}</p>
                  </motion.div>

                  {/* Feature 3: Gamified Experience - Wide Rectangle */}
                  <motion.div variants={bentoCard} className="col-span-1 md:col-span-3 bg-[#f5f5f7] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-end min-h-[300px] md:min-h-[380px] gap-12 md:gap-8">
                     <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-black max-w-md leading-[1.1]">{promoText.feat3_title}</h3>
                     <p className="text-sm md:text-lg text-[#86868b] font-medium max-w-2xl leading-relaxed">{promoText.feat3_desc}</p>
                  </motion.div>

                  {/* Call to Action Button */}
                  <motion.div variants={bentoCard} className="col-span-1 md:col-span-3 flex justify-center mt-8 md:mt-12">
                     <button onClick={() => setIsPrototypeBannerOpen(false)} className="px-10 py-5 bg-black text-white text-[11px] md:text-sm font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform duration-300 shadow-2xl active:scale-95 flex items-center gap-3">
                        {promoText.btn} <ArrowRight size={18} strokeWidth={2.5} />
                     </button>
                  </motion.div>

               </motion.div>
               
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {(isSearchFocused || isFilterOpen) && (
        <div className="fixed inset-0 bg-black/20 z-[35]" onClick={() => {setIsSearchFocused(false); setIsFilterOpen(false);}} />
      )}

      <nav className={`fixed w-full z-40 ${showPrototypeBanner ? 'top-[36px]' : 'top-0'} ${transitionClass} ${pushClass} ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-2 md:py-3 shadow-sm' : 'bg-transparent border-b border-transparent py-3 md:py-4'}`}>
        <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 flex flex-col gap-2.5 relative">
          <div className="flex items-center justify-between w-full relative">
            
            <div ref={searchContainerRef} className={`relative flex flex-col`}>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  executeSearch(searchQuery);
                }}
                onClick={() => {
                  if (!isSearchFocused && window.innerWidth < 768) {
                    setIsSearchFocused(true);
                    setTimeout(() => searchInputRef.current?.focus(), 100);
                  }
                }}
                className={`shrink-0 flex items-center rounded-full transition-all duration-300 overflow-hidden cursor-pointer md:cursor-auto ${
                  isSearchFocused 
                    ? 'w-[200px] md:w-72 lg:w-80 px-3.5 py-1.5 md:px-4 md:py-2.5 bg-gray-100 border border-gray-200' 
                    : `w-8 h-8 md:h-auto px-0 justify-center md:w-72 lg:w-80 md:px-4 md:py-2.5 md:justify-start ${
                        isScrolled || currentView !== 'shop' || isFilterOpen 
                          ? 'bg-gray-100 border border-gray-200' 
                          : 'bg-transparent md:bg-white/20 md:backdrop-blur-md md:border md:border-white/30 md:hover:bg-white/30 hover:bg-white/30'
                      }`
                }`}
              >
                <button type="submit" className="flex items-center justify-center focus:outline-none shrink-0" onClick={(e) => { if (!isSearchFocused && window.innerWidth < 768) e.preventDefault(); }}>
                  <Search className={`w-3.5 h-3.5 md:w-4 md:h-4 transition-colors ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'text-gray-500 hover:text-gray-900' : 'text-white hover:text-gray-200'}`} strokeWidth={2} />
                </button>
                <input 
                  ref={searchInputRef}
                  type="text" 
                  placeholder="Search vibes..." 
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`bg-transparent border-none outline-none font-medium tracking-wide transition-all duration-300 text-[12px] md:text-sm ${
                    isSearchFocused ? 'ml-2.5 w-full opacity-100' : 'w-0 opacity-0 ml-0 md:w-full md:opacity-100 md:ml-2.5'
                  } ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'placeholder-gray-400 text-gray-900' : 'placeholder-white/80 text-white'}`} 
                />
                {searchQuery && isSearchFocused && (
                  <button type="button" onClick={clearSearch} className={`ml-2 p-1 rounded-full hover:bg-black/10 transition-colors ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'text-gray-500' : 'text-white'}`}>
                    <X size={12} strokeWidth={3} />
                  </button>
                )}
              </form>

              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-[calc(100%+12px)] left-0 w-[calc(100vw-48px)] sm:w-[350px] md:w-[450px] bg-white border border-gray-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden flex flex-col z-[80]"
                  >
                    {searchQuery.trim() === '' ? (
                      <div className="flex flex-col py-4">
                        {recentSearches.length > 0 && (
                          <div className="mb-6">
                            <div className="px-5 flex justify-between items-center mb-3">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Recent Searches</span>
                            </div>
                            <div className="flex flex-col">
                              {recentSearches.map((query, i) => (
                                <div key={i} className="flex items-center justify-between px-5 py-2.5 hover:bg-gray-50 cursor-pointer group transition-colors" onClick={() => executeSearch(query)}>
                                  <div className="flex items-center gap-3 text-gray-600 group-hover:text-black transition-colors">
                                    <History size={14} className="text-gray-400 group-hover:text-black" />
                                    <span className="text-[13px] font-medium">{query}</span>
                                  </div>
                                  <button onClick={(e) => removeRecentSearch(e, query)} className="text-gray-300 hover:text-red-500 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-all">
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div>
                          <div className="px-5 flex justify-between items-center mb-3">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#a88922]">Trending Vibes</span>
                          </div>
                          <div className="flex flex-wrap gap-2 px-5">
                            {TRENDING_SEARCHES.map((trend, i) => (
                              <button type="button" key={i} onClick={() => executeSearch(trend)} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full hover:border-[#a88922]/50 hover:bg-[#a88922]/5 transition-colors text-[12px] text-gray-700 font-medium">
                                <TrendingUp size={12} className="text-[#a88922]" /> {trend}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col py-2">
                        {currentSuggestions.length > 0 ? (
                          <>
                            <div className="px-5 py-3 border-b border-gray-50 mb-1 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => executeSearch(searchQuery)}>
                               <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white"><Search size={14} strokeWidth={2.5}/></div>
                               <span className="text-sm font-bold text-gray-900">Search for "{searchQuery}"</span>
                            </div>
                            {currentSuggestions.map((suggestion, i) => (
                              <div key={i} className="flex items-center px-5 py-3 hover:bg-gray-50 cursor-pointer group transition-colors" onClick={() => executeSearch(suggestion)}>
                                <Search size={14} className="text-gray-400 mr-3 group-hover:text-[#a88922] transition-colors" />
                                <span className="text-[13px] font-medium text-gray-600 group-hover:text-black transition-colors capitalize">{suggestion}</span>
                              </div>
                            ))}
                          </>
                        ) : (
                           <div className="px-5 py-8 flex flex-col items-center justify-center text-center text-gray-400">
                              <Search size={24} className="mb-2 opacity-20" />
                              <span className="text-sm font-medium text-gray-900 mb-1">Press Enter to search</span>
                              <span className="text-[11px]">Discover matching vibes for "{searchQuery}"</span>
                           </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${isSearchFocused ? 'opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto' : 'opacity-100'}`}>
              <button onClick={() => {setCurrentView('shop'); setActiveSearchQuery(""); setSearchQuery(""); setActiveCategory('New Arrivals'); clearFilters();}} className={`text-xl md:text-2xl font-semibold tracking-widest uppercase transition-colors ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'text-gray-900' : 'text-white'}`}>LE VIBE</button>
            </div>

            <div className={`flex items-center gap-1.5 md:gap-2 shrink-0 transition-opacity duration-300 ${isSearchFocused ? 'opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto' : 'opacity-100'}`}>
              <button onClick={() => setCurrentView('lookbook')} className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full transition-colors relative ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? (currentView === 'lookbook' ? 'bg-black text-white' : 'bg-gray-50 text-gray-900 hover:bg-gray-100') : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'}`}>
                 <Heart className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                 {savedVibes.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-[#a88922] rounded-full"></span>}
              </button>
              
              <button onClick={() => setCurrentView('profile')} className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full transition-colors ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'bg-gray-50 text-gray-900 hover:bg-gray-100' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'}`}>
                <User className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
              </button>
              
              <button onClick={() => {setIsFilterOpen(false); setIsCartOpen(!isCartOpen);}} className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full transition-colors relative ${isScrolled || currentView !== 'shop' || isSearchFocused || isFilterOpen ? 'bg-gray-50 text-gray-900 hover:bg-gray-100' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'}`}>
                <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                {cartTotalItems > 0 && <span className="absolute -top-1 -right-1 w-3.5 h-3.5 md:w-4 md:h-4 bg-black text-white text-[8px] md:text-[9px] font-bold flex items-center justify-center rounded-full border-[1.5px] border-white shadow-sm">{cartTotalItems}</span>}
              </button>
            </div>
          </div>
          {currentView === 'shop' && !activeSearchQuery && (
            <div className={`flex items-center gap-1.5 md:gap-2 overflow-x-auto hide-scrollbar transition-all duration-300 ${isScrolled ? 'opacity-100 max-h-[50px] pb-1 mt-1' : 'opacity-0 max-h-0 pb-0 mt-0 md:opacity-100 md:max-h-[50px] md:pb-1 md:mt-0 overflow-hidden md:overflow-auto'}`}>
              {CATEGORIES.map((category) => (
                <button key={category} onClick={() => setActiveCategory(category)} className={`px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[11px] md:text-sm font-medium transition-colors shrink-0 border ${activeCategory === category ? (isScrolled || isSearchFocused || isFilterOpen ? 'border-transparent bg-gray-100 text-gray-900' : 'border-transparent bg-white text-gray-900') : (isScrolled || isSearchFocused || isFilterOpen ? 'border-gray-200 bg-white text-gray-700' : 'border-white/30 bg-white/10 text-white backdrop-blur-md')}`}>
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className={`w-full relative ${transitionClass} ${pushClass}`}>
        
        {isCartOpen && <div className="fixed inset-0 z-[55] bg-black/5 cursor-pointer" onClick={() => setIsCartOpen(false)} />}

        {/* 🟡 View 1: Shop Landing */}
        {currentView === 'shop' && (
          <>
            {!activeSearchQuery && (
              <section className="relative w-full h-screen min-h-[700px] flex items-center pt-24">
                <div className="absolute inset-0 z-0 bg-gray-900 overflow-hidden">
                  <img src="https://img2.pic.in.th/download-2c36d75ef25a5e4b4.png" alt="Hero" className="w-full h-full object-cover object-top opacity-90" />
                </div>
                <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 pt-20 lg:pt-0">
                  <div className="max-w-3xl">
                    <p className="text-white/80 font-medium tracking-widest text-xs md:text-sm mb-4 uppercase">Interactive Styling</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase leading-[1.05] tracking-tight">Complete<br/>Your<br/>Vibe</h1>
                  </div>
                  <div className="max-w-md lg:ml-auto lg:text-right">
                    <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 font-semibold md:font-medium">It's not just about a single piece; it's about the entire story. Discover and craft your complete look with our interactive styling experience.</p>
                    <motion.button whileHover={{ scale: 1.05 }} className="relative flex items-center gap-4 bg-white text-gray-900 pl-6 pr-2 py-2 rounded-full overflow-hidden group shadow-xl ml-auto">
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-black rounded-full scale-100 group-hover:scale-[15] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                      <span className="relative z-10 font-semibold text-base group-hover:text-white transition-colors duration-500">Shop Now</span>
                      <div className="relative z-10 text-white w-11 h-11 flex items-center justify-center rounded-full"><ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} /></div>
                    </motion.button>
                  </div>
                </div>
              </section>
            )}

            <main className={`max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 ${activeSearchQuery ? 'pt-32 pb-24 min-h-[70vh]' : 'py-24'}`}>
              
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight text-gray-900">
                    {activeSearchQuery ? `Results for "${activeSearchQuery}"` : (activeCategory === 'New Arrivals' ? 'Our Products' : activeCategory)}
                  </h2>
                  {(activeSearchQuery || activeFilterCount > 0) && <p className="text-sm text-gray-500 mt-2">{displayedProducts.length} items found</p>}
                </div>
                
                {activeSearchQuery && activeFilterCount === 0 ? (
                  <button onClick={() => { setActiveSearchQuery(""); setSearchQuery(""); clearFilters(); }} className="text-sm font-medium text-gray-500 underline underline-offset-4 hover:text-black transition-colors">Clear Search</button>
                ) : (
                  <button 
                    onClick={() => { setIsCartOpen(false); setIsFilterOpen(true); }} 
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border transition-colors relative ${activeFilterCount > 0 ? 'bg-black text-white border-black hover:bg-gray-900' : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'}`}
                  >
                    <SlidersHorizontal className="w-4 h-4" /> Filters
                    {activeFilterCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm border-2 border-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                )}
              </div>

              {displayedProducts.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <Search size={48} strokeWidth={1} className="mb-4 opacity-50" />
                    <p className="text-sm font-medium uppercase tracking-widest text-black">No matches found</p>
                    <p className="text-xs mt-2 text-center max-w-md leading-relaxed">
                      Try searching for something else or adjusting your filters.
                    </p>
                    <button onClick={() => { setActiveSearchQuery(""); setSearchQuery(""); clearFilters(); }} className="mt-8 px-6 py-2.5 border border-gray-200 rounded-full text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors">Clear All Filters</button>
                 </div>
              ) : (
                 <div className="flex flex-row gap-3 md:gap-6 items-start w-full">
                   {renderMasonryColumns()}
                 </div>
              )}

              {visibleCount < displayedProducts.length && (
                <div className="flex justify-center mt-16 md:mt-24">
                  <button 
                    onClick={() => setVisibleCount(prev => prev + 24)}
                    className="px-10 py-4 border border-gray-900 text-gray-900 text-[11px] font-bold uppercase tracking-widest rounded-full hover:bg-gray-900 hover:text-white transition-colors duration-300 shadow-sm"
                  >
                    Discover More
                  </button>
                </div>
              )}
            </main>
          </>
        )}

        {/* 🔵 View 2: Product Detail */}
        {currentView === 'detail' && selectedProduct && (
          <div className="max-w-[1500px] mx-auto px-0 md:px-12 lg:px-20 pt-20 md:pt-32 pb-40">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-24 items-start">
              
              <div className="w-full lg:w-[55%] flex flex-col gap-4">
                {(selectedProduct.images || [selectedProduct.image]).map((img, i) => (
                  <div key={i} className="w-full bg-gray-50 rounded-sm overflow-hidden">
                    <img src={img || 'https://via.placeholder.com/800'} className="w-full h-auto object-cover" alt={`${selectedProduct.name} ${i + 1}`} />
                  </div>
                ))}
              </div>

              <div className="w-full lg:w-[45%] px-6 md:px-0 py-6 md:py-0 flex flex-col lg:sticky lg:top-32">
                <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-3">
                     <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">{selectedProduct.gender}</span>
                     <span className="text-[10px] text-gray-300">|</span>
                     <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">REF. {selectedProduct.sku}</span>
                   </div>
                   <button onClick={(e) => toggleWishlist(e, selectedProduct.id)} className="text-gray-900 hover:text-gray-500 transition-colors">
                      <Heart size={22} className={wishlist.includes(selectedProduct.id) ? 'fill-pink-500 text-pink-500' : ''} strokeWidth={1.2} />
                   </button>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4 tracking-tight leading-tight">{selectedProduct.name}</h1>
                
                <div className="flex items-end gap-3 mb-10">
                   <p className="text-2xl font-semibold text-gray-900">฿{selectedProduct.price.toLocaleString()}</p>
                   {selectedProduct.originalPrice && (
                      <>
                        <p className="text-sm font-medium text-gray-400 line-through mb-1">฿{selectedProduct.originalPrice.toLocaleString()}</p>
                        <div className="bg-red-600 text-white px-3 py-1 rounded-full mb-1.5 flex items-center justify-center">
                           <span className="text-[10px] font-black uppercase tracking-wider leading-none pt-[1px]">{selectedProduct.discountTag}</span>
                        </div>
                      </>
                   )}
                </div>

                <div className="mb-8 border-b border-gray-100 pb-8">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[12px] font-semibold text-gray-900 uppercase tracking-wider">Color</span>
                    <span className="text-[12px] text-gray-500">{selectedProduct.color}</span>
                  </div>
                  <div className="flex gap-3">
                     {getAvailableColors(selectedProduct.color).map(col => (
                        <button
                           key={col}
                           title={col}
                           onClick={() => {/* Mock color change */}}
                           className={`w-7 h-7 rounded-full transition-all flex items-center justify-center ${
                              selectedProduct.color === col 
                              ? 'border-[2px] border-black scale-110' 
                              : 'border border-gray-200 opacity-70 hover:opacity-100 hover:scale-105'
                           }`}
                           style={{ backgroundColor: COLOR_HEX_MAP[col] || '#000000' }}
                        />
                     ))}
                  </div>
                </div>

                <div className="mb-10">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[12px] font-semibold text-gray-900 uppercase tracking-wider">Size</span>
                    <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-[11px] font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                      Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                      <button 
                        key={size}
                        onClick={() => setDetailSize(size)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-sm transition-all ${
                           detailSize === size 
                           ? 'bg-black text-white font-medium' 
                           : 'bg-white text-gray-600 hover:border-gray-400 border border-gray-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 mb-10">
                  <button 
                    onClick={(e) => handleAddToCart(e, selectedProduct)}
                    className="w-full h-14 bg-black text-white rounded-full text-sm font-bold uppercase tracking-widest hover:bg-gray-900 transition-all active:scale-[0.98]"
                  >
                    Add to Cart
                  </button>
                  
                  <motion.button 
                    onMouseEnter={() => setHoveredEquipProductId(selectedProduct.id)}
                    onMouseLeave={() => setHoveredEquipProductId(null)}
                    whileHover={{ 
                      scale: 1.02,
                      borderColor: '#a88922',
                      boxShadow: '0 0 20px 0 rgba(168, 137, 34, 0.4)'
                    }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => addToMixMatch(e, selectedProduct)}
                    className="w-full h-14 border border-black text-gray-900 bg-white rounded-full text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 relative overflow-hidden group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#a88922]/10 to-transparent z-0"
                      initial={{ x: '-100%' }}
                      animate={hoveredEquipProductId === selectedProduct.id ? { x: '100%' } : { x: '-100%' }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                    />
                    
                    <motion.div
                      animate={{ 
                        scale: hoveredEquipProductId === selectedProduct.id ? 1.4 : 1, 
                        rotate: hoveredEquipProductId === selectedProduct.id ? 90 : 0 
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                      className="relative z-10 flex items-center justify-center"
                    >
                      <Plus size={18} strokeWidth={2.5} className={`transition-colors duration-300 ${hoveredEquipProductId === selectedProduct.id ? 'text-[#a88922]' : 'text-black'}`} /> 
                    </motion.div>

                    <span className={`relative z-10 transition-colors duration-300 ${hoveredEquipProductId === selectedProduct.id ? 'text-[#a88922]' : 'text-gray-900'}`}>
                      Equip to Vibe Set
                    </span>
                  </motion.button>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-100 rounded-2xl p-5 bg-white shadow-sm">
                    <h3 className="text-[12px] font-bold uppercase tracking-widest text-gray-900 mb-3">Description</h3>
                    <div className="relative">
                      <p className={`text-[13px] text-gray-600 leading-relaxed font-medium ${!isDescExpanded ? 'line-clamp-3' : ''}`}>
                        {selectedProduct.description}
                      </p>
                      {!isDescExpanded && (
                        <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                      )}
                    </div>
                    <button 
                      onClick={() => setIsDescExpanded(!isDescExpanded)}
                      className="text-[11px] font-bold text-gray-900 underline underline-offset-4 hover:text-gray-500 transition-colors mt-2"
                    >
                      {isDescExpanded ? 'Read Less' : 'Read More'}
                    </button>
                  </div>

                  <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                    <button 
                      onClick={() => setOpenAccordion(openAccordion === 'ship' ? null : 'ship')}
                      className="w-full flex items-center justify-between p-5 text-left"
                    >
                      <span className="text-[12px] font-bold uppercase tracking-widest text-gray-900">Shipping</span>
                      {openAccordion === 'ship' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    <AnimatePresence>
                      {openAccordion === 'ship' && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="px-5 pb-6 grid grid-cols-2 gap-y-6 gap-x-4">
                             <div className="flex gap-3">
                               <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center shrink-0"><Percent size={16} /></div>
                               <div><p className="text-[10px] text-gray-400 font-bold uppercase">Discount</p><p className="text-xs font-bold">Disc 50%</p></div>
                             </div>
                             <div className="flex gap-3">
                               <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center shrink-0"><Layers size={16} /></div>
                               <div><p className="text-[10px] text-gray-400 font-bold uppercase">Package</p><p className="text-xs font-bold">Regular Package</p></div>
                             </div>
                             <div className="flex gap-3">
                               <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center shrink-0"><Clock size={16} /></div>
                               <div><p className="text-[10px] text-gray-400 font-bold uppercase">Delivery Time</p><p className="text-xs font-bold">3-4 Working Days</p></div>
                             </div>
                             <div className="flex gap-3">
                               <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center shrink-0"><Truck size={16} /></div>
                               <div><p className="text-[10px] text-gray-400 font-bold uppercase">Estimation Arrive</p><p className="text-xs font-bold">10 - 12 Oct 2026</p></div>
                             </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                    <button 
                      onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                      className="w-full flex items-center justify-between p-5 text-left"
                    >
                      <span className="text-[12px] font-bold uppercase tracking-widest text-gray-900">Product Care</span>
                      {openAccordion === 'care' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    <AnimatePresence>
                      {openAccordion === 'care' && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="px-5 pb-6">
                            <ul className="text-[13px] text-gray-600 leading-relaxed font-medium list-disc pl-4 space-y-2">
                              <li>Wash at max 30°C.</li>
                              <li>Do not bleach.</li>
                              <li>Do not tumble dry.</li>
                              <li>Iron at maximum sole plate temperature of 110°C.</li>
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 🟣 View 3: Lookbook */}
        {currentView === 'lookbook' && (
          <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 pt-32 pb-40">
            
            <div className="flex flex-col items-center mb-24 md:mb-32">
              <h1 className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight mb-4 uppercase">Lookbook</h1>
              <p className="text-gray-500 text-sm tracking-wide">Your curated collection and single items.</p>
            </div>

            <LayoutGroup>
              <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12 items-start">
                
                {lookbookGridItems.length === 0 && (
                   <div className="col-span-full py-32 flex flex-col items-center justify-center text-gray-400">
                      <Heart size={48} strokeWidth={1} className="mb-4 opacity-50" />
                      <p className="text-sm font-medium uppercase tracking-widest">Your Lookbook is empty</p>
                      <p className="text-xs mt-2">Save items or full vibes to see them here.</p>
                   </div>
                )}

                {lookbookGridItems.map((gridElement) => {
                  
                  if (gridElement.type === 'vibe-header') {
                    const { vibe, staggerIndex } = gridElement;
                    return (
                      <motion.div 
                        layout
                        custom={staggerIndex}
                        initial="hidden" animate="visible" variants={lookbookDropInVariants}
                        key={`header-${vibe.id}`}
                        className="col-span-1 aspect-[3/4] bg-[#111111] rounded-sm p-6 flex flex-col justify-between border-[1.5px] border-[#a88922] shadow-[0_10px_30px_rgba(168,137,34,0.15)] relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#a88922]/20 blur-[50px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                        
                        <div>
                          <div className="flex justify-between items-start mb-6 relative z-10">
                            <span className="text-[#a88922] text-[9px] font-black uppercase tracking-[0.2em] bg-[#a88922]/10 border border-[#a88922]/20 px-2.5 py-1 rounded-full">Curated Set</span>
                            <button 
                              onClick={() => setExpandedVibeId(null)}
                              className="w-8 h-8 bg-gray-800/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/80 transition-colors"
                            >
                              <X size={14} strokeWidth={2.5} />
                            </button>
                          </div>
                          <h3 className="text-3xl font-bold text-white tracking-tight leading-tight relative z-10">{vibe.name}</h3>
                          <p className="text-[10px] text-gray-400 mt-3 uppercase tracking-widest relative z-10">{vibe.items.length} Items Included</p>
                        </div>
                        
                        <button 
                          onClick={() => loadVibeToDock(vibe.items, vibe.name)} 
                          className="w-full py-3.5 bg-[#a88922] text-white text-[10px] font-black uppercase tracking-[0.15em] rounded-full hover:bg-white hover:text-black transition-all duration-300 flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(168,137,34,0.3)] active:scale-95 relative z-10"
                        >
                          <Layers size={14} /> Load to Dock
                        </button>
                      </motion.div>
                    );
                  }

                  if (gridElement.type === 'vibe-item') {
                    const { item, vibe, staggerIndex } = gridElement;
                    return (
                      <motion.div 
                        layout
                        custom={staggerIndex}
                        initial="hidden" animate="visible" variants={lookbookDropInVariants}
                        key={`vibe-item-${vibe.id}-${item.id}`}
                        className="col-span-1 group cursor-pointer flex flex-col relative"
                        onClick={() => handleProductClick(item)}
                      >
                        <div className="absolute -inset-2 bg-[#a88922]/5 rounded-xl -z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative rounded-sm overflow-hidden bg-[#111111] mb-4 aspect-[3/4] border-[1.5px] border-[#111111] group-hover:border-[#a88922] shadow-md transition-colors duration-300">
                          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm px-2 py-1.5 rounded-sm z-10 border border-white/10 shadow-sm flex flex-col gap-1 items-start">
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#a88922]">{item.slot}</span>
                          </div>
                          <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] opacity-90 group-hover:opacity-100" />
                        </div>
                        <div className="px-1 flex flex-col">
                          <h3 className="text-base font-normal text-gray-900 tracking-tight leading-snug">{item.name}</h3>
                          <div className="flex items-end gap-2 mt-0.5">
                            <p className="text-sm font-semibold text-[#a88922] tracking-wide">฿{item.price.toLocaleString()}</p>
                            {item.originalPrice && <span className="text-[10px] text-gray-400 line-through mb-0.5">฿{item.originalPrice.toLocaleString()}</span>}
                          </div>
                        </div>
                      </motion.div>
                    );
                  }

                  if (gridElement.type === 'vibe-album') {
                    const { vibe } = gridElement;
                    return (
                      <motion.div 
                        layout
                        key={`album-${vibe.id}`}
                        className="col-span-1 flex flex-col group cursor-pointer"
                        onClick={() => setExpandedVibeId(vibe.id)}
                      >
                        <div className="relative w-full aspect-[3/4] mb-4">
                          {vibe.items.slice(0, 3).reverse().map((item, idx, arr) => {
                            const isTop = idx === arr.length - 1;
                            return (
                              <div 
                                key={item.id + idx}
                                className={`absolute inset-0 bg-gray-100 rounded-sm shadow-md border border-white/50 transition-all duration-500 origin-bottom 
                                  ${idx === 0 ? 'rotate-6 translate-x-3 translate-y-3 opacity-60' : 
                                    idx === 1 ? '-rotate-3 -translate-x-2 translate-y-1 opacity-80' : 
                                    'rotate-0 z-10 group-hover:-translate-y-2'}`}
                                style={{ zIndex: idx * 10 }}
                              >
                                <img src={item.image} className="w-full h-full object-cover rounded-sm grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                                
                                {isTop && (
                                  <>
                                    <div className="absolute inset-0 border-[1.5px] border-[#a88922] rounded-sm pointer-events-none z-20"></div>
                                    <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm z-20">
                                      <Bookmark size={10} className="text-[#a88922] fill-[#a88922]" />
                                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#a88922] mt-px">Vibe Set</span>
                                    </div>
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center rounded-sm z-10">
                                      <span className="bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">Expand Set</span>
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div className="px-1">
                          <h3 className="text-base font-bold text-gray-900 tracking-tight leading-snug group-hover:text-[#a88922] transition-colors">{vibe.name}</h3>
                          <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase tracking-[0.15em]">{vibe.items.length} Items Included</p>
                        </div>
                      </motion.div>
                    );
                  }

                  if (gridElement.type === 'wishlist-item') {
                    const { product } = gridElement;
                    return (
                      <motion.div 
                        layout 
                        key={`wish-${product.id}`} 
                        className="col-span-1 group cursor-pointer flex flex-col" 
                        onClick={() => handleProductClick(product)}
                      >
                        <div className="relative rounded-sm overflow-hidden bg-gray-50 mb-4 aspect-[3/4]">
                          {product.discountTag && (
                             <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full z-10 shadow-sm flex items-center justify-center">
                                <span className="text-[9px] font-black uppercase tracking-wider leading-none pt-[1px]">{product.discountTag}</span>
                             </div>
                          )}
                          <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                          <button onClick={(e) => toggleWishlist(e, product.id)} className="absolute top-4 right-4 p-2 bg-white/60 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-colors opacity-100">
                            <Heart className="w-4 h-4 fill-pink-500 text-pink-500" strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="px-1 flex flex-col">
                          <h3 className="text-base font-normal text-gray-900 tracking-tight leading-snug">{product.name}</h3>
                          <div className="flex items-end gap-2 mt-0.5">
                            <p className={`text-sm font-semibold tracking-wide ${product.originalPrice ? 'text-red-600' : 'text-gray-500'}`}>฿{product.price.toLocaleString()}</p>
                            {product.originalPrice && <p className="text-[10px] font-medium text-gray-400 line-through mb-px">฿{product.originalPrice.toLocaleString()}</p>}
                          </div>
                        </div>
                      </motion.div>
                    );
                  }
                  
                  return null;
                })}
              </motion.div>
            </LayoutGroup>
          </div>
        )}

        {/* 🟢 View 4: Profile */}
        {currentView === 'profile' && (
          <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 pt-40 pb-40 flex flex-col items-center justify-center min-h-[60vh]">
             <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <User size={32} className="text-gray-400" />
             </div>
             <h1 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-2 uppercase">My Profile</h1>
             <p className="text-gray-500 text-sm tracking-wide uppercase">Coming Soon</p>
          </div>
        )}

        {/* 🌟 View 5: FULL CART PAGE */}
        {currentView === 'cart' && (
          <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 pt-32 pb-40">
            <div className="flex flex-col items-center mb-16 md:mb-20">
              <h1 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-3 uppercase">Cart</h1>
              <p className="text-gray-500 text-sm tracking-wide">You have <span className="font-bold text-gray-900">{cartTotalItems}</span> items in your cart</p>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400 border border-gray-100 rounded-sm bg-gray-50/50">
                 <ShoppingCart size={48} strokeWidth={1} className="mb-4 opacity-50" />
                 <p className="text-sm font-medium uppercase tracking-widest">Your cart is empty</p>
                 <button onClick={() => setCurrentView('shop')} className="mt-8 px-8 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-900 transition-colors shadow-md">Continue Shopping</button>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                 {/* 🛒 Left Column: Cart Items */}
                 <div className="flex-1 w-full flex flex-col gap-10">
                    <LayoutGroup>
                      {cartItems.map((item, idx) => {
                        
                        // 🔴 Full Vibe Set in Full Cart
                        if (item.type === 'vibe') {
                          const isExpanded = expandedCartVibes.includes(item.id);
                          const currentDockTotal = item.items.reduce((s, sub) => s + (sub.price * (sub.quantity || 1)), 0);
                          const currentOriginalTotal = item.items.reduce((s, sub) => s + ((sub.originalPrice || sub.price) * (sub.quantity || 1)), 0);
                          const currentFinalPrice = Math.floor(currentDockTotal * 0.75); 
                          const hasItemDiscounts = currentOriginalTotal > currentDockTotal; 
                          const safeOriginalTotal = currentOriginalTotal || 0;
                          const safeFinalPrice = currentFinalPrice || 0;

                          return (
                            <motion.div layout key={item.id} className="flex flex-col border-[1.5px] border-[#a88922] bg-white rounded-[1.5rem] shadow-sm relative group overflow-hidden">
                               <motion.div layout="position" className="absolute top-0 right-0 w-64 h-64 bg-[#a88922]/10 blur-[50px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></motion.div>
                               
                               <motion.div layout="position" className="absolute top-4 right-4 md:top-6 md:right-6 z-30 flex items-center gap-2">
                                  <div className="w-10 h-10 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full flex items-center justify-center text-gray-500 shadow-sm transition-transform cursor-pointer hover:bg-gray-50" onClick={(e) => { e.stopPropagation(); toggleExpandCartVibe(item.id); }}>
                                     <ChevronDown size={20} strokeWidth={2.5} className={`${isExpanded ? 'rotate-180' : ''} transition-transform`}/>
                                  </div>
                                  <button onClick={(e) => { e.stopPropagation(); removeCartItem(item.id, null, 'vibe-whole'); }} className="w-10 h-10 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 shadow-sm transition-all">
                                     <Trash2 size={18} strokeWidth={1.5} />
                                  </button>
                               </motion.div>

                               {/* Set Header */}
                               <motion.div layout="position" className="bg-transparent p-6 md:p-8 flex gap-6 md:gap-10 relative z-10 cursor-pointer hover:bg-gray-50/50 transition-colors" onClick={() => toggleExpandCartVibe(item.id)}>
                                 
                                 {/* 🔴 Stacked Album Image */}
                                 <motion.div layout="position" className="w-32 h-44 md:w-44 md:h-60 relative shrink-0">
                                   {item.items.slice(0, 3).reverse().map((subItem, sIdx) => (
                                      <div key={sIdx} className={`absolute inset-0 rounded-sm shadow-md transition-all duration-300 bg-white border border-gray-100 ${sIdx === 0 ? 'rotate-6 translate-x-3 translate-y-3 opacity-60' : sIdx === 1 ? '-rotate-3 translate-x-1.5 opacity-80' : 'z-10 group-hover:-translate-y-1'}`} style={{ zIndex: sIdx }}>
                                          <img src={subItem.image} className="w-full h-full object-cover rounded-sm" />
                                          {/* VIBE SET Badge */}
                                          {sIdx === 2 && (
                                            <div className="absolute top-2 left-2 bg-black text-[#a88922] text-[8px] md:text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-sm flex items-center gap-1.5 z-20">
                                              <Bookmark size={10} strokeWidth={2.5} className="fill-[#a88922]"/> VIBE SET
                                            </div>
                                          )}
                                      </div>
                                   ))}
                                 </motion.div>

                                 {/* 🔴 Details & Prices */}
                                 <motion.div layout="position" className="flex-1 flex flex-col justify-center h-full py-1">
                                   
                                    <div className="flex flex-col items-start w-full pr-24 md:pr-32"> 
                                       <div className="flex flex-wrap items-center gap-2 mb-2">
                                          <span className="text-[11px] md:text-xs text-[#a88922] uppercase tracking-widest font-black flex items-center gap-1.5">
                                            <Sparkles size={14} strokeWidth={2.5} /> Curated Set
                                          </span>
                                          {hasItemDiscounts && (
                                            <div className="bg-red-600 text-white px-2.5 py-[3px] rounded-full animate-pulse shadow-sm shadow-red-500/30 flex items-center justify-center">
                                               <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider leading-none pt-[1px]">STACKED DISCOUNT!</span>
                                            </div>
                                          )}
                                       </div>
                                       <span className="text-xl md:text-2xl font-black leading-snug text-gray-900 mb-2">{item.name}</span>
                                       <div className="text-xs md:text-sm text-gray-500 mt-1">
                                         <span>{item.items.reduce((s, sub) => s + (sub.quantity||1), 0)} Items Included</span>
                                       </div>
                                    </div>

                                    {/* 🔴 ราคารวมของเซต */}
                                    <div className="mt-auto flex items-end justify-end w-full pt-4">
                                       <div className="flex flex-col items-end pr-2 md:pr-4">
                                         {hasItemDiscounts && <span className="text-[12px] md:text-[14px] text-gray-400 line-through leading-none mb-1.5">฿{safeOriginalTotal.toLocaleString()}</span>}
                                         <span className="text-[20px] md:text-[24px] font-black text-red-600 leading-none">฿{safeFinalPrice.toLocaleString()}</span>
                                       </div>
                                    </div>
                                 </motion.div>
                               </motion.div>

                               {/* Expanded Set Details */}
                               <AnimatePresence>
                                 {isExpanded && (
                                   <motion.div 
                                     variants={staggerContainer} initial="hidden" animate="visible" exit="hidden" 
                                     className="flex flex-col gap-8 pt-6 border-t border-[#a88922]/20 overflow-hidden bg-gray-50/50 px-6 md:px-8 pb-8"
                                   >
                                      {item.items.map((subItem, sIdx) => (
                                        <motion.div variants={staggerItem} key={sIdx} className="flex gap-6 md:gap-8 items-start relative group/sub">
                                           <button onClick={() => removeCartItem(subItem.id, subItem.selectedSize, 'vibe-subitem', item.id)} className="absolute top-0 right-0 p-1 text-gray-300 hover:text-red-500 transition-colors z-10">
                                              <Trash2 size={20} strokeWidth={1.5} />
                                           </button>
                                           
                                           <div className="w-24 h-32 md:w-28 md:h-40 bg-white rounded-sm overflow-hidden border border-gray-200 shrink-0 relative">
                                              <img src={subItem.image} className="w-full h-full object-cover" />
                                           </div>
                                           
                                           <div className="flex-1 flex flex-col h-full py-0.5">
                                              <div className="flex items-center gap-2 mb-1.5 pr-8">
                                                 <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-[#a88922] bg-[#a88922]/10 px-2 py-0.5 rounded-sm">{subItem.slot}</span>
                                                 <span className="text-[10px] md:text-[11px] text-gray-400 font-semibold uppercase">REF. {subItem.sku}</span>
                                              </div>
                                              <h4 className="text-base md:text-lg font-medium text-gray-900 leading-snug mb-2 pr-8">{subItem.name}</h4>
                                              
                                              <div className="flex flex-col gap-1 text-[12px] md:text-[13px] text-gray-500 mb-4">
                                                 <span>Color: {subItem.color}</span>
                                                 <span>Size: {subItem.selectedSize}</span>
                                              </div>

                                              <div className="mt-auto flex justify-end w-full pt-1">
                                                 <div className="flex flex-col items-end gap-2">
                                                    <div className="flex flex-col items-end">
                                                       {subItem.originalPrice && <span className="text-[11px] text-gray-400 line-through leading-none mb-1">฿{subItem.originalPrice.toLocaleString()}</span>}
                                                       <span className={`text-[16px] md:text-[18px] font-semibold leading-none ${subItem.originalPrice ? 'text-red-600' : 'text-gray-900'}`}>฿{subItem.price.toLocaleString()}</span>
                                                    </div>
                                                    <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                                                      <button onClick={() => updateCartQuantity(subItem.id, -1, subItem.selectedSize, 'vibe-subitem', item.id)} className="text-gray-400 hover:text-gray-900 transition-colors"><Minus size={14} strokeWidth={1.5}/></button>
                                                      <span className="text-[13px] font-bold w-4 text-center text-gray-900">{subItem.quantity || 1}</span>
                                                      <button onClick={() => updateCartQuantity(subItem.id, 1, subItem.selectedSize, 'vibe-subitem', item.id)} className="text-gray-400 hover:text-gray-900 transition-colors"><Plus size={14} strokeWidth={1.5}/></button>
                                                    </div>
                                                 </div>
                                              </div>
                                           </div>
                                        </motion.div>
                                      ))}
                                   </motion.div>
                                 )}
                               </AnimatePresence>
                            </motion.div>
                          );
                        }

                        return (
                          <motion.div layout key={`${item.id}-${item.selectedSize}`} className="flex gap-6 md:gap-10 items-start border border-gray-100 p-6 md:p-8 rounded-sm bg-white shadow-sm relative group">
                            <button onClick={() => removeCartItem(item.id, item.selectedSize, 'single')} className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-gray-300 hover:text-red-500 transition-colors z-10">
                               <Trash2 size={20} strokeWidth={1.5} />
                            </button>
                            
                            <div className="w-28 h-40 md:w-36 md:h-48 bg-gray-50 rounded-sm overflow-hidden border border-gray-100/50 shrink-0 relative">
                              <img src={item.image} className="w-full h-full object-cover" />
                            </div>
                            
                            <div className="flex-1 flex flex-col h-full py-1">
                              <div className="flex justify-between items-start mb-2 pr-10">
                                <span className="text-[10px] md:text-[11px] text-gray-400 uppercase tracking-widest font-semibold">REF. {item.sku}</span>
                              </div>
                              
                              <h3 className="text-lg md:text-xl font-medium leading-snug text-gray-900 mb-2 pr-10">{item.name}</h3>
                              
                              <div className="flex flex-col gap-1 text-[12px] md:text-[13px] text-gray-500 mb-4">
                                 <span>Color: {item.color}</span>
                                 <span>Size: {item.selectedSize || item.size}</span>
                              </div>

                              <div className="mt-auto flex justify-end w-full pt-2">
                                 <div className="flex flex-col items-end gap-2">
                                    <div className="flex flex-col items-end">
                                       {item.originalPrice && <span className="text-[11px] text-gray-400 line-through leading-none mb-1">฿{item.originalPrice.toLocaleString()}</span>}
                                       <span className={`text-[16px] md:text-[18px] font-semibold leading-none ${item.originalPrice ? 'text-red-600' : 'text-gray-900'}`}>฿{item.price.toLocaleString()}</span>
                                    </div>
                                    <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                                      <button onClick={() => updateCartQuantity(item.id, -1, item.selectedSize, 'single')} className="text-gray-400 hover:text-gray-900 transition-colors"><Minus size={14} strokeWidth={1.5}/></button>
                                      <span className="text-[13px] font-bold w-5 text-center text-gray-900">{item.quantity}</span>
                                      <button onClick={() => updateCartQuantity(item.id, 1, item.selectedSize, 'single')} className="text-gray-400 hover:text-gray-900 transition-colors"><Plus size={14} strokeWidth={1.5}/></button>
                                    </div>
                                 </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </LayoutGroup>
                 </div>

                 {/* 💳 Right Column: Order Summary */}
                 <div className="w-full lg:w-[480px] xl:w-[540px] shrink-0 sticky top-32 flex flex-col gap-4">
                    
                    {/* Order Summary Box */}
                    <div className="border border-gray-100 rounded-2xl p-6 md:p-8 bg-white shadow-sm">
                       <h3 className="text-sm md:text-[15px] font-bold uppercase tracking-widest text-gray-900 mb-6">Order Summary</h3>
                       
                       <div className="flex flex-col gap-4 mb-6 text-[13px] md:text-sm text-gray-600 font-medium">
                         <div className="flex justify-between items-center">
                           <span>Subtotal ({cartTotalItems} items)</span>
                           <span className="font-semibold text-gray-900">฿{cartRawTotal.toLocaleString()}</span>
                         </div>
                         
                         {cartItemDiscounts > 0 && (
                           <div className="flex justify-between items-center text-red-600">
                             <span>Item Discounts</span>
                             <span className="font-semibold">-฿{cartItemDiscounts.toLocaleString()}</span>
                           </div>
                         )}
                         
                         {cartVibeDiscounts > 0 && (
                           <div className="flex justify-between items-center text-red-600 font-bold">
                             <span className="flex items-center gap-1.5"><Sparkles size={14} strokeWidth={2.5}/> Full Vibe Bonus (-25%)</span>
                             <span>-฿{cartVibeDiscounts.toLocaleString()}</span>
                           </div>
                         )}

                         <div className="flex justify-between items-center mt-2">
                           <span>Shipping</span>
                           <span className="font-semibold text-gray-900">฿0</span>
                         </div>
                       </div>

                       <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-end">
                         <div className="flex flex-col pb-1">
                           <span className="text-[13px] md:text-sm font-bold uppercase tracking-widest text-gray-900">Total</span>
                         </div>
                         <div className="flex flex-col items-end">
                           <span className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight leading-none mb-1.5">฿{cartFinalTotal.toLocaleString()}</span>
                           <span className="text-[11px] text-black font-medium tracking-wide uppercase">VAT Included</span>
                         </div>
                       </div>

                       <div className="flex flex-col gap-3">
                         <button className="w-full h-14 bg-black text-white text-[12px] font-bold uppercase tracking-widest rounded-full hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 shadow-md active:scale-[0.98]">
                           Proceed to Checkout <ArrowRight size={16} strokeWidth={2}/>
                         </button>
                         <button onClick={() => { setCurrentView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="w-full h-14 bg-white text-gray-900 border border-gray-900 text-[12px] font-bold uppercase tracking-widest rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center shadow-sm active:scale-[0.98]">
                           Continue Shopping
                         </button>
                       </div>
                    </div>

                    {/* Additional Information Links */}
                    <div className="flex flex-col mt-2 gap-3 md:gap-4">
                       <button className="flex items-center justify-between p-5 md:p-6 border border-gray-100 rounded-2xl bg-white shadow-sm cursor-pointer group hover:border-gray-300 hover:shadow-md transition-all text-left">
                          <div className="flex gap-4 md:gap-5 items-start">
                             <CreditCard size={32} className="text-gray-900 shrink-0 mt-0.5" strokeWidth={1} />
                             <div>
                               <h4 className="text-[15px] md:text-base font-bold text-gray-900 mb-1">Payment Information</h4>
                               <p className="text-[12px] md:text-[13px] text-gray-500 leading-relaxed pr-4 font-medium">Credit Card, Debit Card, Bank Transfer (Domestic) or PromptPay</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors shrink-0" strokeWidth={1.5} />
                       </button>

                       <button className="flex items-center justify-between p-5 md:p-6 border border-gray-100 rounded-2xl bg-white shadow-sm cursor-pointer group hover:border-gray-300 hover:shadow-md transition-all text-left">
                          <div className="flex gap-4 md:gap-5 items-start">
                             <Truck size={32} className="text-gray-900 shrink-0 mt-0.5" strokeWidth={1} />
                             <div>
                               <h4 className="text-[15px] md:text-base font-bold text-gray-900 mb-1">Delivery Details</h4>
                               <p className="text-[12px] md:text-[13px] text-gray-500 leading-relaxed pr-4 font-medium">Complimentary delivery or in-store pickup</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors shrink-0" strokeWidth={1.5} />
                       </button>

                       <button className="flex items-center justify-between p-5 md:p-6 border border-gray-100 rounded-2xl bg-white shadow-sm cursor-pointer group hover:border-gray-300 hover:shadow-md transition-all text-left">
                          <div className="flex gap-4 md:gap-5 items-start">
                             <RefreshCcw size={32} className="text-gray-900 shrink-0 mt-0.5" strokeWidth={1} />
                             <div>
                               <h4 className="text-[15px] md:text-base font-bold text-gray-900 mb-1">Returns & Exchanges</h4>
                               <p className="text-[12px] md:text-[13px] text-gray-500 leading-relaxed pr-4 font-medium">Complimentary, in-store and online</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors shrink-0" strokeWidth={1.5} />
                       </button>

                       <button className="flex items-center justify-between p-5 md:p-6 border border-gray-100 rounded-2xl bg-white shadow-sm cursor-pointer group hover:border-gray-300 hover:shadow-md transition-all text-left">
                          <div className="flex gap-4 md:gap-5 items-start">
                             <Gift size={32} className="text-gray-900 shrink-0 mt-0.5" strokeWidth={1} />
                             <div>
                               <h4 className="text-[15px] md:text-base font-bold text-gray-900 mb-1">Gifting</h4>
                               <p className="text-[12px] md:text-[13px] text-gray-500 leading-relaxed pr-4 font-medium">The perfect gift, down to the last detail</p>
                             </div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors shrink-0" strokeWidth={1.5} />
                       </button>
                    </div>

                 </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🔴 Sidebar สำหรับระบบ Filter */}
      <aside className={`fixed right-0 w-full md:w-[400px] z-[60] bg-white border-l border-gray-100 shadow-2xl flex flex-col transform ${isFilterOpen ? 'translate-x-0' : 'translate-x-full'} ${transitionClass} ${showPrototypeBanner ? 'top-[36px] h-[calc(100vh-36px)]' : 'top-0 h-full'}`}>
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-gray-100 shrink-0">
          <h2 className="text-base font-bold uppercase tracking-widest flex items-center gap-3 text-gray-900">
            <SlidersHorizontal size={18} /> Filters & Sort
          </h2>
          <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors active:scale-90 text-gray-400 hover:text-gray-900"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-10 hide-scrollbar">
            
           {/* Sort Options */}
           <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-3">Sort By</h3>
              <div className="flex flex-col gap-3">
                 {['recommended', 'price-asc', 'price-desc'].map((sortType) => (
                    <label key={sortType} onClick={() => setFilterSort(sortType)} className="flex items-center gap-3 cursor-pointer group">
                       <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${filterSort === sortType ? 'border-[#a88922]' : 'border-gray-300 group-hover:border-gray-500'}`}>
                          {filterSort === sortType && <div className="w-2.5 h-2.5 bg-[#a88922] rounded-full" />}
                       </div>
                       <span className="text-sm text-gray-700 font-medium select-none">
                          {sortType === 'recommended' ? 'Recommended' : sortType === 'price-asc' ? 'Price: Low to High' : 'Price: High to Low'}
                       </span>
                    </label>
                 ))}
              </div>
           </div>

           {/* Price Options */}
           <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-3">Price</h3>
              <div className="flex flex-col gap-3">
                 {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-1500', label: 'Under ฿1,500' },
                    { id: '1500-3000', label: '฿1,500 - ฿3,000' },
                    { id: 'over-3000', label: 'Over ฿3,000' }
                 ].map((priceOption) => (
                    <label key={priceOption.id} onClick={() => setFilterPrice(priceOption.id)} className="flex items-center gap-3 cursor-pointer group">
                       <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${filterPrice === priceOption.id ? 'border-[#a88922]' : 'border-gray-300 group-hover:border-gray-500'}`}>
                          {filterPrice === priceOption.id && <div className="w-2.5 h-2.5 bg-[#a88922] rounded-full" />}
                       </div>
                       <span className="text-sm text-gray-700 font-medium select-none">{priceOption.label}</span>
                    </label>
                 ))}
              </div>
           </div>

           {/* Colors Options */}
           <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-3">Color</h3>
              <div className="flex flex-wrap gap-3">
                 {availableColors.map((color) => {
                    const isSelected = filterColors.includes(color);
                    return (
                       <button 
                          key={color} 
                          onClick={() => toggleColorFilter(color)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${isSelected ? 'border-gray-900 bg-gray-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                       >
                          <div className="w-3.5 h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: COLOR_HEX_MAP[color] || '#000' }} />
                          <span className="text-xs font-medium text-gray-700">{color}</span>
                       </button>
                    )
                 })}
              </div>
           </div>

        </div>

        <div className="p-6 md:p-8 border-t border-gray-100 bg-white shrink-0 flex flex-col gap-3">
          <button 
             onClick={() => setIsFilterOpen(false)} 
             className="w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-900 transition-all active:scale-[0.98] shadow-md"
          >
             Show Results ({displayedProducts.length})
          </button>
          <button 
             onClick={clearFilters} 
             disabled={activeFilterCount === 0}
             className={`w-full h-12 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${activeFilterCount > 0 ? 'text-gray-900 hover:bg-gray-50' : 'text-gray-300 pointer-events-none'}`}
          >
             Clear All Filters
          </button>
        </div>
      </aside>

      {/* 🔴 NEW GAMIFIED & CLEAN DOCK (Premium 1-Row Mobile Style) */}
            {currentView !== 'lookbook' && currentView !== 'cart' && (
            <div className={`fixed bottom-0 left-0 right-0 z-50 px-2 sm:px-4 md:px-6 flex flex-col justify-end items-center pointer-events-none pb-[calc(1rem+env(safe-area-inset-bottom))] md:pb-8 ${transitionClass} ${pushClass}`}>
              
              <AnimatePresence>
                {showNotification && (
                  <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.9 }} className="absolute -top-16 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 pointer-events-auto z-[70] whitespace-nowrap">
                    <Sparkles size={14} className="text-amber-400" />
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{aiMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
      
              {/* Mini Pill (Apple Style Floating Button) สำหรับตอนที่ซ่อน Dock */}
              <AnimatePresence>
                {!isDockExpanded && (
                  <motion.button
                    initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.9 }} transition={{ type: "spring", stiffness: 260, damping: 25 }}
                    onClick={() => setIsDockExpanded(true)}
                    className="absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] bg-white/90 backdrop-blur-3xl border border-white/80 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] rounded-full px-5 md:px-6 py-3.5 flex items-center gap-3 z-[60] pointer-events-auto hover:bg-white hover:scale-105 transition-all"
                  >
                    <Sparkles size={16} className="text-gray-900" />
                    <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-gray-900 mt-px">Vibe Dock</span>
                    {selectedCount > 0 && <div className="bg-black text-white text-[10px] font-bold px-2 py-0.5 flex items-center justify-center rounded-full ml-1 shadow-sm">{selectedCount}</div>}
                  </motion.button>
                )}
              </AnimatePresence>
      
              {/* 🔴 Full Dock Wrapper */}
              <motion.div
                 initial={false}
                 animate={{ y: isDockExpanded ? 0 : 150, opacity: isDockExpanded ? 1 : 0, scale: isDockExpanded ? 1 : 0.95 }}
                 transition={{ type: "spring", stiffness: 260, damping: 25 }}
                 className={`relative pointer-events-auto w-full flex flex-col items-center gap-2`}
              >
                 {/* 🔴 MOBILE FLOATING COMMERCE PILL (Dynamic Island Style) */}
                 <AnimatePresence>
                    {(selectedCount > 0 || totalSlotsCount >= 2) && isDockExpanded && (
                       <motion.div
                          initial={{ opacity: 0, y: 20, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                          className="md:hidden flex items-center justify-between bg-[#111] backdrop-blur-2xl text-white pl-4 pr-1.5 py-1.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.2)] w-auto min-w-[200px] max-w-[320px] border border-white/10 relative z-40 mb-2"
                       >
                          <div className="flex flex-col mr-3">
                             <div className="flex items-center gap-1.5 mb-px">
                                <span className="text-[7px] font-bold text-gray-300 uppercase tracking-widest leading-none">
                                   {totalSlotsCount >= 2 ? 'Full Vibe' : 'Selected'}
                                </span>
                                {totalSlotsCount >= 2 && <span className="bg-red-500 text-white text-[5px] font-black px-1.5 py-[1px] rounded-[2px] leading-none">-25%</span>}
                             </div>
                             <div className="flex items-end gap-1.5">
                                <span className="text-[12px] font-black leading-none">
                                   ฿{totalSlotsCount >= 2 ? fullSetPotentialPrice.toLocaleString() : selectedTotal.toLocaleString()}
                                </span>
                                {totalSlotsCount >= 2 && <span className="text-[7px] text-gray-400 line-through leading-none mb-px">฿{dockTotal.toLocaleString()}</span>}
                             </div>
                          </div>
                          
                          <div className="flex items-center gap-1.5 shrink-0">
                             {/* 🔴 ปุ่ม Save Vibe จะโผล่มาเฉพาะตอนเลือกไอเทม 2 ชิ้นขึ้นไป */}
                             {totalSlotsCount >= 2 && (
                                <button 
                                   onClick={saveCurrentVibe} 
                                   className="h-7 px-3 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1 transition-all bg-[#a88922] text-white hover:bg-[#8a7019] active:scale-95 shadow-sm"
                                >
                                   <Bookmark size={10} strokeWidth={2.5}/> Save
                                </button>
                             )}
                             <button 
                                onClick={() => handleAddDockToCart(totalSlotsCount >= 2)} 
                                className="h-7 px-3.5 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1 transition-all bg-white text-black hover:bg-gray-200 active:scale-95 shadow-sm"
                             >
                                <ShoppingCart size={10} strokeWidth={2.5}/> Add
                             </button>
                          </div>
                       </motion.div>
                    )}
                 </AnimatePresence>
      
                 <div className="relative w-full md:w-auto mx-auto flex justify-center">
                    
                    <AnimatePresence>
                      {totalSlotsCount >= 2 && isDockExpanded && (
                        <motion.button
                          initial={{ opacity: 0, y: 10, x: 0 }}
                          animate={{ opacity: 1, y: -38, x: 0 }} 
                          exit={{ opacity: 0, y: 10, x: 0 }}
                          whileHover={{ scale: 1.05, backgroundColor: '#000' }}
                          onClick={saveCurrentVibe}
                          className="hidden md:flex absolute left-6 bg-[#a88922] text-white px-4 py-1.5 rounded-full items-center gap-1.5 shadow-[0_10px_25px_rgba(168,137,34,0.4)] z-[60] border border-white/20"
                        >
                          <Bookmark size={10} strokeWidth={3} className="md:w-3 md:h-3"/>
                          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em]">Save Vibe</span>
                        </motion.button>
                      )}
                    </AnimatePresence>
      
                    {/* 🔴 MAIN DOCK CONTAINER: 1-Row Always (สี่เหลี่ยมขอบมน) */}
                    <div className="bg-white/90 backdrop-blur-3xl border border-gray-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] rounded-2xl md:rounded-[2rem] p-1.5 md:p-2.5 flex items-center gap-1 md:gap-3 relative z-50 w-auto overflow-visible">
                      
                      {/* 🔴 DESKTOP INPUT */}
                      <motion.div onMouseEnter={() => setIsInputHovered(true)} onMouseLeave={() => !aiPrompt && setIsInputHovered(false)} animate={{ width: isInputHovered || aiPrompt ? 180 : 48 }} className="hidden md:flex h-[76px] bg-gray-50 rounded-full items-center overflow-hidden transition-all border border-gray-100 relative cursor-pointer shrink-0">
                        <div className="w-[48px] shrink-0 flex items-center justify-center text-gray-400">
                          {isInputHovered || aiPrompt ? <WandSparkles size={18} className="animate-pulse" /> : <ChevronRight size={20} />}
                        </div>
                        <input type="text" value={aiPrompt} onChange={handlePromptChange} placeholder="GENERATE VIBE..." className="flex-1 bg-transparent border-none outline-none font-bold text-[9px] uppercase tracking-widest placeholder-gray-300 pr-4" />
                      </motion.div>
      
                      {/* 🔴 MOBILE MAGIC BUTTON & EXPANDING INPUT */}
                      <div className="md:hidden shrink-0 w-5 h-[44px] relative">
                        <button onClick={() => { setIsInputFocused(true); setTimeout(() => mobileInputRef.current?.focus(), 100); }} className="w-full h-full bg-gray-50 hover:bg-gray-100 border border-gray-200/50 rounded-full flex justify-center items-center text-gray-500 hover:text-[#a88922] transition-colors shadow-inner shadow-white">
                            <ChevronRight size={12} strokeWidth={3} />
                        </button>
                      </div>
      
                      {/* 🔴 MOBILE FULL-DOCK INPUT OVERLAY (Expands from left) */}
                      <AnimatePresence>
                        {isInputFocused && (
                          <motion.div 
                             initial={{ width: 20, opacity: 0 }} 
                             animate={{ width: 'calc(100% - 12px)', opacity: 1 }} 
                             exit={{ width: 20, opacity: 0 }} 
                             transition={{ type: "spring", stiffness: 300, damping: 25 }}
                             className="md:hidden absolute left-1.5 top-1.5 bottom-1.5 z-[70] bg-white/95 backdrop-blur-3xl rounded-[1.25rem] p-1.5 shadow-lg border border-[#a88922]/30 overflow-hidden"
                          >
                             <div className="flex h-full w-full items-center gap-1.5 min-w-[280px]">
                               <div className="w-8 h-8 shrink-0 bg-[#a88922]/10 rounded-xl flex justify-center items-center text-[#a88922]"><WandSparkles size={14}/></div>
                               <input 
                                 ref={mobileInputRef} type="text" value={aiPrompt} onChange={handlePromptChange} placeholder="TYPE VIBE (e.g. TOKYO)..."
                                 className="flex-1 h-8 bg-transparent border-none px-2 text-[10px] font-bold outline-none uppercase tracking-widest placeholder-gray-300 min-w-0"
                               />
                               <button onClick={() => { setIsInputFocused(false); spinGacha(); }} disabled={isSpinning} className="w-14 h-8 bg-black text-white text-[9px] font-bold uppercase tracking-widest rounded-xl shadow-md active:scale-95 shrink-0 flex justify-center items-center">
                                  {isSpinning ? <Loader2 size={14} className="animate-spin" /> : 'SPIN'}
                               </button>
                               <button onClick={() => setIsInputFocused(false)} className="w-8 h-8 shrink-0 bg-gray-100 hover:bg-gray-200 transition-colors rounded-[10px] flex justify-center items-center text-gray-500"><X size={14} strokeWidth={3}/></button>
                             </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
      
                      {/* 🔴 THE 5 HERO SLOTS (ขยายใหญ่ขึ้นเป็น 52x52px บนมือถือ) */}
                      <div className="flex items-center justify-center gap-0.5 md:gap-2 relative shrink-0">
                        {Object.keys(SLOT_ABBR).map((slot) => {
                          const item = dockItems[slot];
                          const isSelected = selectedSlots[slot];
                          const SlotIcon = RPGSlotIcons[slot];
                          const hoveredProduct = products.find(p => p.id === hoveredEquipProductId);
                          const isTargetingThisSlot = hoveredProduct?.slot === slot;
                          
                          return (
                            <div key={slot} className="relative group/slot" onMouseEnter={() => setHoveredSlot(slot)} onMouseLeave={() => setHoveredSlot(null)}>
                              <AnimatePresence>
                                {item && hoveredSlot === slot && !isSpinning && (
                                  <motion.button initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} onClick={(e) => clearSlot(e, slot)} className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white border border-gray-200 text-gray-400 hover:text-red-500 rounded-full flex items-center justify-center z-40 shadow-md transition-colors"><X size={8} strokeWidth={3} /></motion.button>
                                )}
                              </AnimatePresence>
      
                              {/* ขนาด Slot โตขึ้นมาเป็น w-[52px] h-[52px] */}
                              <motion.div 
                                onClick={() => toggleSlotSelection(slot)} whileHover={item ? { y: -4, scale: 1.05 } : {}}
                                className={`w-[52px] h-[52px] md:w-24 md:h-24 rounded-[14px] md:rounded-[1.25rem] border-[1.5px] md:border-2 transition-all duration-300 cursor-pointer relative overflow-hidden flex items-center justify-center ${isTargetingThisSlot ? 'border-[#a88922] bg-white shadow-[0_0_20px_rgba(168,137,34,0.4)]' : item ? (isSelected ? 'border-black bg-white shadow-md' : 'border-gray-200 opacity-40 grayscale') : 'border-dashed border-gray-300 bg-gray-50/50'}`}
                              >
                                <div className={`absolute top-1 left-1.5 md:top-1.5 md:left-2 text-[5px] md:text-[7px] font-black uppercase tracking-[0.2em] z-10 transition-colors ${isTargetingThisSlot ? 'text-[#a88922]' : 'text-gray-400'}`}>
                                   <span className="md:hidden">{slot.substring(0,3)}</span>
                                   <span className="hidden md:inline">{slot}</span>
                                </div>
                                
                                {!item ? (
                                  <div className={`flex flex-col items-center justify-center w-full h-full pt-1.5 md:pt-2 transition-colors ${isTargetingThisSlot ? 'text-[#a88922]' : ''}`}><SlotIcon /></div>
                                ) : (
                                  <>
                                    <motion.img initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={item.image} className={`w-full h-full object-cover transition-all duration-300 ${(isSpinning && activeSpunSlots.includes(slot)) ? 'blur-sm animate-pulse' : ''} ${isTargetingThisSlot ? 'opacity-50' : ''}`} />
                                    {!isSpinning && (
                                      <div className={`absolute bottom-0.5 right-0.5 md:bottom-1.5 md:right-1.5 w-3.5 h-3.5 md:w-6 md:h-6 rounded-[0.2rem] md:rounded-md z-20 flex items-center justify-center transition-all duration-300 border-[1px] md:border-[1.5px] ${isSelected ? 'bg-black border-black shadow-sm' : 'bg-white/80 border-gray-300 shadow-sm backdrop-blur-sm'}`}>
                                        <Check size={8} className={`md:w-3 md:h-3 transition-all duration-300 ${isSelected ? 'text-white scale-100 opacity-100' : 'text-gray-400 scale-50 opacity-0 group-hover/slot:opacity-50 group-hover/slot:scale-75'}`} strokeWidth={3} />
                                      </div>
                                    )}
                                    {isTargetingThisSlot && (
                                      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1.2, opacity: 1 }} transition={{ repeat: Infinity, duration: 0.8, repeatType: "reverse" }} className="absolute inset-0 flex items-center justify-center z-30"><div className="w-5 h-5 md:w-8 md:h-8 bg-[#a88922] rounded-full flex items-center justify-center shadow-lg"><Plus size={10} className="text-white md:w-4 md:h-4" strokeWidth={3} /></div></motion.div>
                                    )}
                                  </>
                                )}
                              </motion.div>
                            </div>
                          );
                        })}
                      </div>
      
                      {/* 🔴 ACTIONS (Mobile: Shrinked | Desktop: Full Panel) */}
                      <div className="md:hidden flex items-center gap-1 shrink-0">
                          {/* Mobile Spin Button (Round, w-10 h-10) */}
                          <button onClick={spinGacha} disabled={isSpinning} className="w-10 h-10 bg-black text-white rounded-full flex justify-center items-center shadow-md active:scale-95 transition-all">
                              {isSpinning ? <Loader2 size={12} className="animate-spin" /> : <Dices size={16} />}
                          </button>
      
                          {/* Mobile Summary / Receipt Button (Vertical Pill, w-5 h-[44px]) */}
                          <div className="relative flex items-center">
                             <button onClick={() => setShowSummary(!showSummary)} className="w-5 h-[44px] bg-gray-50 border border-gray-200/80 text-gray-600 rounded-full flex justify-center items-center shadow-sm active:scale-95 hover:bg-gray-100 transition-all">
                                 <Receipt size={10} strokeWidth={2.5} />
                             </button>
                             
                             {/* Mobile Summary Pop-up Overlay */}
                             <AnimatePresence>
                                {showSummary && (
                                   <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.9 }} className="md:hidden absolute bottom-[calc(100%+12px)] right-0 w-[180px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-2.5 z-[80]">
                                      <div className="flex justify-between items-center border-b border-gray-100 pb-1.5 mb-1.5">
                                         <span className="text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5"><Receipt size={10} strokeWidth={2.5} /> Summary</span>
                                         <button onClick={() => setShowSummary(false)} className="text-gray-400 p-1"><X size={10} strokeWidth={3} /></button>
                                      </div>
                                      <div className="flex flex-col gap-1 mb-2">
                                         {Object.keys(SLOT_ABBR).map(slot => (dockItems[slot] && selectedSlots[slot]) ? <div key={slot} className="flex justify-between text-[7.5px]"><span className="font-bold text-gray-500 uppercase">{slot}</span><span className="font-bold text-gray-900">฿{dockItems[slot].price.toLocaleString()}</span></div> : null)}
                                         {isFullSet && <div className="flex justify-between text-[7.5px] text-[#a88922] font-black mt-1"><span>DISC 25%</span><span>-฿{(selectedTotal - finalSetPrice).toLocaleString()}</span></div>}
                                      </div>
                                      <div className="flex justify-between items-end pt-1.5 border-t border-gray-100">
                                         <span className="text-[7.5px] font-bold text-gray-400 uppercase">Total</span>
                                         <span className="text-[11px] font-black text-gray-900">฿{finalSetPrice.toLocaleString()}</span>
                                      </div>
                                   </motion.div>
                                )}
                             </AnimatePresence>
                          </div>
                      </div>
      
                      {/* Desktop Actions (Hidden on mobile) */}
                      <div className="hidden md:flex items-center gap-1.5 md:gap-2 md:pl-4 md:border-l border-gray-100 shrink-0">
                          <div className="flex gap-2 w-[240px]">
                              <div className="flex flex-col gap-2 w-full">
                                 <div className="flex gap-2 h-[44px] w-full">
                                    <button onClick={spinGacha} disabled={isSpinning} className={`flex-1 bg-black text-white rounded-full flex justify-center items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest shadow-md transition-all active:scale-95 ${isSpinning ? 'opacity-50' : 'hover:bg-gray-900'}`}>
                                      <Dices size={14} className="w-5 h-5"/> {isSpinning ? 'SPINNING...' : 'SPIN GACHA'}
                                    </button>
                                    <button onClick={() => setShowSummary(true)} className="w-[44px] shrink-0 bg-gray-50 hover:bg-gray-100 transition-colors rounded-full flex justify-center items-center text-gray-500">
                                      <Receipt size={14} className="w-5 h-5"/>
                                    </button>
                                 </div>
                                 <div className="flex gap-2 h-[44px] w-full">
                                    <button onClick={() => handleAddDockToCart(false)} disabled={selectedCount === 0} className={`flex-1 bg-white border border-gray-200 rounded-full flex items-center justify-between px-3 shadow-sm transition-all active:scale-95 ${selectedCount === 0 ? 'opacity-40 pointer-events-none' : 'hover:border-gray-400 hover:bg-gray-50'}`}>
                                      <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-tight">Selected</span>
                                      <span className="text-[11px] font-black text-gray-900 leading-tight">฿{selectedTotal.toLocaleString()}</span>
                                    </button>
                                    <button onClick={() => handleAddDockToCart(true)} disabled={totalSlotsCount < 2} className={`flex-1 bg-white border border-[#a88922]/40 rounded-full flex items-center justify-between px-3 shadow-sm transition-all active:scale-95 relative overflow-hidden ${totalSlotsCount < 2 ? 'opacity-40 pointer-events-none border-gray-200' : 'hover:border-[#a88922] hover:bg-[#a88922]/5'}`}>
                                      {totalSlotsCount >= 2 && <div className="absolute inset-0 bg-gradient-to-r from-[#a88922]/10 to-transparent pointer-events-none" />}
                                      <div className="flex flex-col items-start justify-center relative z-10">
                                        <div className="flex items-center gap-1">
                                          <span className={`text-[8px] font-black uppercase tracking-widest leading-none ${totalSlotsCount < 2 ? 'text-gray-400' : 'text-[#a88922]'}`}>Full Vibe</span>
                                          {totalSlotsCount >= 2 && <span className="text-[6px] bg-red-500 text-white px-1 py-[1px] rounded-sm font-bold tracking-wider leading-none shadow-sm">-25%</span>}
                                        </div>
                                        {totalSlotsCount >= 2 && <span className="text-[6.5px] text-gray-400 line-through font-semibold leading-none mt-0.5">฿{dockTotal.toLocaleString()}</span>}
                                      </div>
                                      <span className={`text-[11px] font-black leading-none relative z-10 ${totalSlotsCount < 2 ? 'text-gray-900' : 'text-red-600'}`}>฿{fullSetPotentialPrice.toLocaleString()}</span>
                                    </button>
                                 </div>
                              </div>
                          </div>
                      </div>
      
                      {/* 🔴 TINY HIDE BUTTON (Pinned Absolute to Top Right) */}
                      <button onClick={() => setIsDockExpanded(false)} className="absolute -top-2.5 -right-1.5 md:-top-3 md:-right-3 w-5 h-5 md:w-6 md:h-6 bg-white border border-gray-200 shadow-md rounded-full flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors z-[80]">
                        <ChevronDown size={10} className="md:w-3 md:h-3" strokeWidth={3} />
                      </button>
      
                      {/* Desktop Summary Overlay logic */}
                      <AnimatePresence>
                         {showSummary && (
                            <motion.div key="summary-desktop" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="hidden md:flex flex-col h-full w-[240px] absolute right-2.5 top-0 bottom-0 bg-white/95 backdrop-blur-xl z-[75] py-2">
                              <div className="flex justify-between items-center mb-1.5"><span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><Receipt size={10} className="w-3 h-3" strokeWidth={2.5} /> Summary</span><button onClick={() => setShowSummary(false)} className="text-gray-400 hover:text-gray-900 transition-colors p-1"><X size={10} className="w-3 h-3" strokeWidth={3} /></button></div>
                              <div className="flex-1 flex flex-col justify-center min-h-0 overflow-y-auto">
                                {selectedCount === 0 ? <span className="text-[9px] text-gray-400 italic text-center">No items selected</span> : (
                                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 w-full pr-1">
                                    {Object.keys(SLOT_ABBR).map(slot => (dockItems[slot] && selectedSlots[slot]) ? <div key={slot} className="flex justify-between items-center text-[8px] leading-none"><span className="font-black text-gray-400 uppercase">{slot.substring(0, 3)}</span><span className="font-bold text-gray-900 truncate">฿{dockItems[slot].price.toLocaleString()}</span></div> : null)}
                                    {isFullSet && <div className="flex justify-between items-center text-[8px] text-[#a88922] font-black leading-none mt-0.5"><span>DISC 25%</span><span>-฿{(selectedTotal - finalSetPrice).toLocaleString()}</span></div>}
                                  </div>
                                )}
                              </div>
                              <div className="pt-1.5 border-t border-gray-100 flex items-center justify-between">
                                <div className="flex flex-col"><span className="text-[8px] font-bold text-gray-400 uppercase leading-none mb-0.5">Total</span><span className="text-[11px] font-black text-gray-900 leading-none">฿{finalSetPrice.toLocaleString()}</span></div>
                                <button onClick={() => handleAddDockToCart(false)} disabled={selectedCount === 0} className={`h-7 px-3 flex items-center justify-center gap-1 rounded-full transition-all active:scale-95 ${selectedCount > 0 ? 'bg-black text-white' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}><ShoppingCart size={8} className="w-3 h-3" strokeWidth={2.5} /><span className="text-[9px] font-bold uppercase tracking-widest">Add</span></button>
                              </div>
                            </motion.div>
                         )}
                      </AnimatePresence>
      
                    </div>
                 </div>
              </motion.div>
            </div>
            )}

      {/* 🔴 Sidebar Mini-Cart */}
      <aside className={`fixed right-0 w-full md:w-[560px] z-[60] border-l border-gray-100 shadow-2xl flex flex-col transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'} ${transitionClass} ${showPrototypeBanner ? 'top-[36px] h-[calc(100vh-36px)]' : 'top-0 h-full'}`}>
        
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-gray-100 shrink-0">
          <h2 className="text-base font-bold uppercase tracking-widest flex items-center gap-3 text-gray-900">
            <ShoppingCart size={18} /> Cart Preview <span className="text-[11px] bg-gray-50 px-2.5 py-0.5 rounded-full text-gray-500 font-medium">{cartTotalItems}</span>
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors active:scale-90 text-gray-400 hover:text-gray-900"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-8 hide-scrollbar">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
              <ShoppingCart size={48} strokeWidth={1} className="mb-4 text-gray-300" />
              <p className="text-sm font-medium uppercase tracking-wider text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            <LayoutGroup>
              <div className="flex flex-col gap-8">
                {cartItems.map((item, idx) => {
                  
                  if (item.type === 'vibe') {
                    const isExpanded = expandedCartVibes.includes(item.id);
                    
                    const currentDockTotal = item.items.reduce((s, sub) => s + (sub.price * (sub.quantity || 1)), 0);
                    const currentOriginalTotal = item.items.reduce((s, sub) => s + ((sub.originalPrice || sub.price) * (sub.quantity || 1)), 0);
                    const currentFinalPrice = Math.floor(currentDockTotal * 0.75); 
                    const hasItemDiscounts = currentOriginalTotal > currentDockTotal; 
                    
                    const safeOriginalTotal = currentOriginalTotal || 0;
                    const safeFinalPrice = currentFinalPrice || 0;

                    return (
                      <motion.div layout key={item.id} className="flex flex-col border-[1.5px] border-[#a88922] bg-white rounded-[1.5rem] shadow-sm relative group overflow-hidden">
                         
                         <motion.div layout="position" className="absolute top-0 right-0 w-32 h-32 bg-[#a88922]/10 blur-[30px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></motion.div>
                         
                         <motion.div layout="position" className="absolute top-3 right-3 md:top-4 md:right-4 z-30 flex items-center gap-1.5">
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full flex items-center justify-center text-gray-500 shadow-sm transition-transform cursor-pointer hover:bg-gray-50" onClick={(e) => { e.stopPropagation(); toggleExpandCartVibe(item.id); }}>
                               <ChevronDown size={16} strokeWidth={2.5} className={`${isExpanded ? 'rotate-180' : ''} transition-transform`}/>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); removeCartItem(item.id, null, 'vibe-whole'); }} className="w-7 h-7 md:w-8 md:h-8 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 shadow-sm transition-all">
                               <Trash2 size={14} strokeWidth={2} />
                            </button>
                         </motion.div>

                         <motion.div layout="position" className="bg-transparent p-4 md:p-5 flex gap-4 md:gap-5 relative z-10 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => toggleExpandCartVibe(item.id)}>
                           
                           <motion.div layout="position" className="w-20 h-28 md:w-24 md:h-32 relative shrink-0">
                             {item.items.slice(0, 3).reverse().map((subItem, sIdx) => (
                                <div key={sIdx} className={`absolute inset-0 rounded-sm shadow-sm transition-all duration-300 bg-white border border-gray-100 ${sIdx === 0 ? 'rotate-6 translate-x-2 translate-y-2 opacity-60' : sIdx === 1 ? '-rotate-3 translate-x-1 opacity-80' : 'z-10 group-hover:-translate-y-1'}`} style={{ zIndex: sIdx }}>
                                    <img src={subItem.image} className="w-full h-full object-cover rounded-sm" />
                                    {sIdx === 2 && (
                                      <div className="absolute top-1.5 left-1.5 bg-black text-[#a88922] text-[7px] md:text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-sm shadow-sm flex items-center gap-1 z-20">
                                        <Bookmark size={8} strokeWidth={2.5} className="fill-[#a88922]"/> VIBE SET
                                      </div>
                                    )}
                                </div>
                             ))}
                           </motion.div>

                           <motion.div layout="position" className="flex-1 flex flex-col justify-center h-full py-0.5 gap-2">
                              <div className="flex flex-col items-start w-full pr-16 md:pr-20"> 
                                 <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                    <span className="text-[10px] text-[#a88922] uppercase tracking-widest font-black flex items-center gap-1">
                                      <Sparkles size={10} strokeWidth={2.5} /> Curated Set
                                    </span>
                                    {hasItemDiscounts && (
                                      <div className="bg-red-600 text-white px-2 py-[3px] rounded-full animate-pulse shadow-sm shadow-red-500/30 flex items-center justify-center">
                                         <span className="text-[7px] md:text-[8px] font-bold uppercase tracking-wider leading-none pt-[1px]">STACKED DISCOUNT!</span>
                                      </div>
                                    )}
                                 </div>
                                 <span className="text-[14px] md:text-[15px] font-black leading-snug text-gray-900 pr-2">{item.name}</span>
                                 <div className="text-[10px] text-gray-500 mt-1">
                                   <span>{item.items.reduce((s, sub) => s + (sub.quantity||1), 0)} Items Included</span>
                                 </div>
                              </div>

                              <div className="mt-auto flex items-end justify-end w-full pt-2">
                                 <div className="flex flex-col items-end pr-2 md:pr-4">
                                   <span className="text-[10px] text-gray-400 line-through leading-none mb-1">฿{safeOriginalTotal.toLocaleString()}</span>
                                   <span className="text-[16px] md:text-[18px] font-black text-red-600 leading-none">฿{safeFinalPrice.toLocaleString()}</span>
                                 </div>
                              </div>
                           </motion.div>
                         </motion.div>

                         <AnimatePresence>
                           {isExpanded && (
                             <motion.div 
                               variants={staggerContainer} initial="hidden" animate="visible" exit="hidden" 
                               className="flex flex-col gap-6 pt-4 border-t border-[#a88922]/20 overflow-hidden bg-gray-50/50 px-4 md:px-5 pb-5"
                             >
                                {item.items.map((subItem, sIdx) => (
                                  <motion.div variants={staggerItem} key={sIdx} className="flex gap-4 md:gap-5 items-start relative group/sub">
                                     <button onClick={() => removeCartItem(subItem.id, subItem.selectedSize, 'vibe-subitem', item.id)} className="absolute top-0 right-0 p-1 text-gray-300 hover:text-red-500 transition-colors z-10">
                                        <Trash2 size={16} strokeWidth={1.5} />
                                     </button>
                                     <div className="w-20 h-28 md:w-24 md:h-32 bg-white rounded-sm overflow-hidden border border-gray-200 shrink-0 relative">
                                        <img src={subItem.image} className="w-full h-full object-cover" />
                                     </div>
                                     <div className="flex-1 flex flex-col h-full py-0.5">
                                        <div className="flex items-center gap-1.5 mb-1 pr-6">
                                           <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#a88922] bg-[#a88922]/10 px-1.5 py-[1px] rounded-sm">{subItem.slot}</span>
                                           <span className="text-[9px] text-gray-400 font-semibold uppercase">REF. {subItem.sku}</span>
                                        </div>
                                        <h4 className="text-[13px] font-medium text-gray-900 leading-snug pr-6">{subItem.name}</h4>
                                        <div className="flex flex-col gap-1 text-[11px] text-gray-500 mt-1.5 mb-1">
                                           <span>Color: {subItem.color}</span>
                                           <span>Size: {subItem.selectedSize}</span>
                                        </div>
                                        <div className="mt-auto flex justify-end w-full pt-1">
                                           <div className="flex flex-col items-end gap-1.5">
                                              <div className="flex flex-col items-end">
                                                 {subItem.originalPrice && <span className="text-[10px] text-gray-400 line-through leading-none mb-0.5">฿{subItem.originalPrice.toLocaleString()}</span>}
                                                 <span className={`text-[14px] font-semibold leading-none ${subItem.originalPrice ? 'text-red-600' : 'text-gray-900'}`}>฿{subItem.price.toLocaleString()}</span>
                                              </div>
                                              <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                                                <button onClick={() => updateCartQuantity(subItem.id, -1, subItem.selectedSize, 'vibe-subitem', item.id)} className="text-gray-400 hover:text-gray-900 transition-colors"><Minus size={14} strokeWidth={1.5}/></button>
                                                <span className="text-[12px] font-bold w-4 text-center text-gray-900">{subItem.quantity || 1}</span>
                                                <button onClick={() => updateCartQuantity(subItem.id, 1, subItem.selectedSize, 'vibe-subitem', item.id)} className="text-gray-400 hover:text-gray-900 transition-colors"><Plus size={14} strokeWidth={1.5}/></button>
                                              </div>
                                           </div>
                                        </div>
                                     </div>
                                  </motion.div>
                                ))}
                             </motion.div>
                           )}
                         </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div layout key={`${item.id}-${item.selectedSize}`} className="flex gap-5 md:gap-6 items-start group relative">
                        <button onClick={() => removeCartItem(item.id, item.selectedSize, 'single')} className="absolute top-0 right-0 p-1 text-gray-300 hover:text-red-500 transition-colors z-10">
                          <Trash2 size={16} strokeWidth={1.5} />
                        </button>
                        <div className="w-24 h-32 md:w-32 md:h-44 bg-gray-50 rounded-sm overflow-hidden border border-gray-100/50 shrink-0 relative">
                          <img src={item.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col h-full py-1">
                          <div className="flex justify-between items-start mb-1 pr-6">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">REF. {item.sku}</span>
                          </div>
                          <span className="text-[14px] font-medium leading-snug text-gray-900 pr-8">{item.name}</span>
                          <div className="flex flex-col gap-1.5 text-[11px] text-gray-500 mt-2 mb-3">
                            <span>Color: {item.color}</span>
                            <span>Size: {item.selectedSize || item.size}</span>
                          </div>
                          <div className="mt-auto flex justify-end w-full pt-2">
                            <div className="flex flex-col items-end gap-1.5">
                              <div className="flex flex-col items-end">
                                 {item.originalPrice && <span className="text-[10px] text-gray-400 line-through leading-none mb-0.5">฿{item.originalPrice.toLocaleString()}</span>}
                                 <span className={`text-[14px] font-semibold leading-none ${item.originalPrice ? 'text-red-600' : 'text-gray-900'}`}>฿{item.price.toLocaleString()}</span>
                              </div>
                              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                                <button onClick={() => updateCartQuantity(item.id, -1, item.selectedSize, 'single')} className="text-gray-400 hover:text-gray-900 transition-colors"><Minus size={14} strokeWidth={1.5}/></button>
                                <span className="text-[12px] font-bold w-4 text-center text-gray-900">{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.id, 1, item.selectedSize, 'single')} className="text-gray-400 hover:text-gray-900 transition-colors"><Plus size={14} strokeWidth={1.5}/></button>
                              </div>
                           </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </LayoutGroup>
          )}
        </div>

        <div className="p-6 md:p-8 border-t border-gray-100 bg-white shrink-0">
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex justify-between text-xs text-gray-500 font-medium">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">฿{cartRawTotal.toLocaleString()}</span>
            </div>
            
            {cartItemDiscounts > 0 && (
              <div className="flex justify-between text-xs text-red-500 font-medium">
                <span>Item Discounts</span>
                <span>-฿{cartItemDiscounts.toLocaleString()}</span>
              </div>
            )}
            
            {cartVibeDiscounts > 0 && (
              <div className="flex justify-between text-xs text-red-600 font-bold">
                <span>Full Vibe Bonus (-25%)</span>
                <span>-฿{cartVibeDiscounts.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-end mt-2 pt-4 border-t border-gray-100 mb-6">
            <span className="text-[12px] font-bold uppercase tracking-widest text-gray-900">Estimated Total</span>
            <span className="text-lg font-bold text-gray-900">฿{cartFinalTotal.toLocaleString()}</span>
          </div>
          
          <button 
             onClick={() => { 
                setIsCartOpen(false); 
                setCurrentView('cart'); 
                window.scrollTo({ top: 0, behavior: 'smooth' }); 
             }} 
             className={`w-full h-14 text-white text-sm font-bold uppercase tracking-widest rounded-full transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${cartItems.length > 0 ? 'bg-black hover:bg-gray-900 shadow-md' : 'bg-gray-200 pointer-events-none'}`}
          >
             <ShoppingCart size={18} strokeWidth={1.5} /> View Cart
          </button>
        </div>
      </aside>

      {/* 🔴 LUXURY FOOTER */}
      {currentView !== 'cart' && (
        <footer className="bg-white border-t border-gray-100 pt-16 md:pt-24 pb-32 md:pb-40 px-6 sm:px-12 lg:px-20 relative z-30">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
             
             <div className="flex flex-col gap-4 lg:col-span-1 pr-0 lg:pr-8">
                <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900">Newsletter</h4>
                <p className="text-[13px] text-gray-500 leading-relaxed font-medium">Sign up to receive the latest news, exclusive collections, and styling vibes.</p>
                <div className="flex items-center border-b border-gray-300 py-2.5 mt-2 focus-within:border-gray-900 transition-colors">
                   <input type="email" placeholder="Email Address" className="w-full text-[13px] outline-none placeholder-gray-400 bg-transparent font-medium" />
                   <button className="text-[10px] font-black uppercase tracking-widest text-gray-900 hover:text-gray-500 transition-colors shrink-0">Subscribe</button>
                </div>
             </div>
             
             <div className="flex flex-col gap-5">
                <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900">Client Services</h4>
                <ul className="text-[13px] text-gray-500 flex flex-col gap-3 font-medium">
                   <li><button className="hover:text-gray-900 transition-colors">Contact Us</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">FAQ</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Track Order</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Returns & Exchanges</button></li>
                </ul>
             </div>
             
             <div className="flex flex-col gap-5">
                <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900">The Company</h4>
                <ul className="text-[13px] text-gray-500 flex flex-col gap-3 font-medium">
                   <li><button className="hover:text-gray-900 transition-colors">About LE VIBE</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Sustainability</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Careers</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Legal & Privacy</button></li>
                </ul>
             </div>
             
             <div className="flex flex-col gap-5">
                <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900">Follow Us</h4>
                <ul className="text-[13px] text-gray-500 flex flex-col gap-3 font-medium">
                   <li><button className="hover:text-gray-900 transition-colors">Instagram</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Facebook</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">TikTok</button></li>
                   <li><button className="hover:text-gray-900 transition-colors">Pinterest</button></li>
                </ul>
             </div>

          </div>
          
          <div className="max-w-[1600px] mx-auto mt-16 md:mt-24 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
             <span>&copy; {new Date().getFullYear()} LE VIBE. All Rights Reserved.</span>
             <div className="flex gap-4 md:gap-6">
                <button className="hover:text-gray-900 transition-colors">Privacy Policy</button>
                <button className="hover:text-gray-900 transition-colors">Terms of Service</button>
             </div>
          </div>
        </footer>
      )}

    </div>
  );
}
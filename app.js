const { createApp, ref, computed, onMounted, nextTick } = Vue;

createApp({
  setup() {
    // Elegant luxury menu database
    const menuItems = ref([
      {
        id: 1,
        category: 'mezza',
        titleAr: 'حمص ملكي فاخر بالصنوبر',
        titleEn: 'Royal Hummus & Pine Nuts',
        desc: 'Creamy stone-ground organic chickpeas topped with roasted golden pine nuts, premium cold-pressed olive oil, organic sumac, and micro-herbs. Served alongside house-baked artisan puffed bread.',
        price: 45,
        rating: 4.9,
        calories: 320,
        signature: true,
        image: 'https://images.unsplash.com/photo-1547058886-f3ee4972f74a?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Organic Chickpeas', 'Tahini', 'Pine Nuts', 'Extra Virgin Olive Oil', 'Organic Sumac']
      },
      {
        id: 2,
        category: 'mezza',
        titleAr: 'بابا غنوج بالترفيل المدخن والرمان',
        titleEn: 'Smoked Truffle Baba Ghanoush',
        desc: 'Charred, smoke-infused aubergine pearls whipped with smooth sesame tahini, finished with premium black truffle oil droplets, ruby pomegranate pearls, and gold-leaf flakes.',
        price: 52,
        rating: 4.8,
        calories: 280,
        signature: false,
        image: 'https://images.unsplash.com/photo-1628294895518-ff34cc22904c?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Fire-roasted Aubergine', 'Truffle-infused Tahini', 'Pomegranate Gems', 'Fresh Mint', 'Gold Leaf Flakes']
      },
      {
        id: 3,
        category: 'mezza',
        titleAr: 'فلافل لؤلؤية بحشوة الحلوم',
        titleEn: 'Gourmet Falafel Pearls',
        desc: 'Crispy hand-formed golden chickpea Spheres filled with melted artisanal Halloumi cheese, dusted with white sesame, and served with a premium wild honey-tahini infusion.',
        price: 40,
        rating: 4.7,
        calories: 390,
        signature: false,
        image: 'https://images.unsplash.com/photo-1593001874117-1f9e1e667bd3?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Chickpeas', 'Artisanal Halloumi', 'Sesame Seeds', 'Cumin', 'Wild Honey-Tahini']
      },
      {
        id: 4,
        category: 'mains',
        titleAr: 'شيش طاووق فاخر بالزعفران المقلي',
        titleEn: 'Saffron Infused Shish Taouk',
        desc: 'Premium organic chicken breast skewers marinated in pure saffron strands, garlic-infused Greek labneh, wild lemon zest, and charred shallots. Flame-grilled over charcoal.',
        price: 85,
        rating: 4.9,
        calories: 540,
        signature: true,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Organic Chicken', 'Persian Saffron', 'Garlic Labneh', 'Preserved Lemon', 'Charred Shallots']
      },
      {
        id: 5,
        category: 'mains',
        titleAr: 'مندي كتف الخروف الملكي المدخن',
        titleEn: 'Royal Lamb Shank Mandi',
        desc: '12-hour ultra slow-cooked Australian lamb shank so tender it slides off the bone, nested upon long-grain smoked basmati rice scented with cloves, cardamoms, and caramelized gold raisins.',
        price: 135,
        rating: 5.0,
        calories: 890,
        signature: true,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Australian Lamb', 'Smoked Basmati', 'Cloves & Cardamom', 'Almonds', 'Gold Raisins']
      },
      {
        id: 6,
        category: 'mains',
        titleAr: 'شكشوكة فاخرة ببيض المزرعة والفيتا',
        titleEn: 'Cast-Iron Spicy Shakshuka',
        desc: 'Poached free-range organic farm eggs cooked slowly in a reduction of vine-ripened tomatoes, sweet bell peppers, smoked sweet paprika, topped with crumbled double-aged goat feta.',
        price: 65,
        rating: 4.8,
        calories: 420,
        signature: false,
        image: 'https://images.unsplash.com/photo-1590412200988-a436bb705300?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Organic Eggs', 'Vine Tomatoes', 'Bell Peppers', 'Aged Feta', 'Fresh Coriander']
      },
      {
        id: 7,
        category: 'mezza',
        titleAr: 'باقة الفتوش الأنيقة بدبس الرمان',
        titleEn: 'Deluxe Fattoush Bouquet',
        desc: 'Hand-picked crispy romaine leaves, purslane, heirloom cherry tomatoes, crunchy watermelon radishes, dusted with wild sumac, house-toasted pita shards, and a light pomegranate glaze.',
        price: 42,
        rating: 4.7,
        calories: 180,
        signature: false,
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Romaine Lettuce', 'Heirloom Tomatoes', 'Purslane', 'Watermelon Radish', 'Pomegranate Molasses']
      },
      {
        id: 8,
        category: 'desserts',
        titleAr: 'بقلاوة إمبراطورية فاخرة بالفستق الحلبي',
        titleEn: 'Imperial Pistachio Baklava',
        desc: 'Forty microscopic layers of hand-rolled flaky phyllo pastry separated by fine clarified butter, packed with premium Antep pistachios and saturated with light orange blossom nectar.',
        price: 48,
        rating: 4.9,
        calories: 460,
        signature: true,
        image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Phyllo Pastry', 'Antep Pistachios', 'Orange Blossom Nectar', 'Clarified Butter', 'Silver Flakes']
      },
      {
        id: 9,
        category: 'desserts',
        titleAr: 'كنافة نابلسية ذهبية بخلاصة الورد',
        titleEn: 'Golden Saffron Kunafa',
        desc: 'Traditional spun pastry shredded fine and crisped perfectly in copper plates over melted Akawi cheese, scented with pure organic rosewater syrup, finished with crushed green pistachios.',
        price: 55,
        rating: 4.9,
        calories: 520,
        signature: true,
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
        ingredients: ['Artisanal Akawi', 'Spun Kunafa Pastry', 'Rosewater Nectar', 'Saffron Syrup', 'Pistachios']
      },
      {
        id: 10,
        category: 'elixirs',
        titleAr: 'إكسير الشاي الملكي بالنعناع والهيل',
        titleEn: 'Royal Mint & Cardamom Elixir',
        desc: 'Premium organic white tea leaves slow-steeped with fresh garden mint leaves, green cardamoms, sweet comb honey, and a delicate spritz of steam-distilled orange blossom.',
        price: 30,
        rating: 4.8,
        calories: 90,
        signature: false,
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
        ingredients: ['White Tea', 'Spearmint', 'Green Cardamom', 'Comb Honey', 'Orange Blossom Essence']
      }
    ]);

    // Active Category and Search Inputs
    const activeCategory = ref('all');
    const searchQuery = ref('');
    const selectedItem = ref(null);
    const isModalOpen = ref(false);

    // Cart Count UI state
    const cartCount = ref(0);
    const isScrolled = ref(false);

    // Toast Notification Feedback state
    const showToast = ref(false);
    const lastAddedItemAr = ref('');

    // Category lists for beautiful filters
    const categories = ref([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      { id: 'mezza', nameAr: 'المقبلات', nameEn: 'Mezza' },
      { id: 'mains', nameAr: 'الرئيسية', nameEn: 'Mains' },
      { id: 'desserts', nameAr: 'الحلويات', nameEn: 'Desserts' },
      { id: 'elixirs', nameAr: 'المشروبات', nameEn: 'Elixirs' }
    ]);

    // Computed Filtered Menu List
    const filteredMenu = computed(() => {
      return menuItems.value.filter(item => {
        const matchesCategory = activeCategory.value === 'all' || item.category === activeCategory.value;
        const query = searchQuery.value.toLowerCase();
        const matchesSearch = item.titleAr.toLowerCase().includes(query) || 
                              item.titleEn.toLowerCase().includes(query) || 
                              item.desc.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });
    });

    // Handle Category Filter change with smooth GSAP transition
    const selectCategory = (category) => {
      activeCategory.value = category;
      animateCards();
    };

    // Card Fade-in & Scale Stagger Animation
    const animateCards = () => {
      nextTick(() => {
        gsap.killTweensOf('.food-card');
        gsap.fromTo('.food-card', 
          { opacity: 0, y: 30, scale: 0.98 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            duration: 0.6, 
            stagger: 0.08, 
            ease: 'power3.out' 
          }
        );
      });
    };

    // Open Cinematic Modal with detail view
    const openDetailModal = (item) => {
      selectedItem.value = item;
      isModalOpen.value = true;
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    };

    const closeDetailModal = () => {
      isModalOpen.value = false;
      document.body.style.overflow = ''; // Unlock scroll
      selectedItem.value = null;
    };

    // Incremental UI Add Button with micro-feedback
    const addToCart = (item, event) => {
      if (event) event.stopPropagation(); // Stop card click opening modal
      cartCount.value++;
      lastAddedItemAr.value = item.titleAr;
      
      // Trigger Toast notification
      showToast.value = true;
      
      // Toast auto-dismiss after 3s
      setTimeout(() => {
        showToast.value = false;
      }, 3000);

      // Micro physical bump animation on the clicked button
      if (event && event.currentTarget) {
        gsap.fromTo(event.currentTarget, 
          { scale: 0.95 }, 
          { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.3)' }
        );
      }

      // Micro scale effect on the header cart badge icon
      gsap.fromTo('.cart-badge-container', 
        { scale: 0.8 }, 
        { scale: 1.2, duration: 0.3, ease: 'back.out(2)', yoyo: true, repeat: 1 }
      );
    };

    // Focus search input with smooth scroll
    const focusSearch = () => {
      const searchInput = document.getElementById('searchInput');
      if (searchInput) {
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          searchInput.focus();
        }, 500);
      }
    };

    // Scrolling event handler for glass navbar transition
    const handleScroll = () => {
      if (window.scrollY > 40) {
        isScrolled.value = true;
      } else {
        isScrolled.value = false;
      }
    };

    // Setup lifecycle and enter animations
    onMounted(() => {
      window.addEventListener('scroll', handleScroll);
      
      // Initial GSAP Hero & Cards Stagger animation
      const tl = gsap.timeline();
      tl.from('.navbar-wrapper', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      })
      .from('.menu-header-container', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      }, '-=0.5')
      .from('.filter-search-container', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6');

      animateCards();

      // Slow floating loop animation for decorative ambient spots
      gsap.to('.bg-ambient', {
        x: '30px',
        y: '-20px',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      gsap.to('.bg-ambient-2', {
        x: '-20px',
        y: '30px',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    return {
      menuItems,
      activeCategory,
      searchQuery,
      selectedItem,
      isModalOpen,
      cartCount,
      isScrolled,
      showToast,
      lastAddedItemAr,
      categories,
      filteredMenu,
      selectCategory,
      openDetailModal,
      closeDetailModal,
      addToCart,
      focusSearch
    };
  }
}).mount('#app');

/**
 * Jersey Stax - Main Interactive Application Logic
 * Pair programmed for Jersey Stax / Righteous Eatz Catering, LLC
 */

// Application State
const state = {
    cart: [],
    pricingMode: 'walkup', // 'walkup' (Regular) | 'schedule' (+$1.00)
    scheduledDate: '',
    scheduledTime: '',
    selectedCategory: 'all',
    truckStatus: 'open', // 'open' | 'enroute' | 'closed'
    soundEnabled: true,
    ownerPin: (function() {
        try {
            return localStorage.getItem('jersey_stax_owner_pin') || '1631';
        } catch(e) {
            return '1631';
        }
    })(),
    isOwnerUnlocked: false,
    activeOwnerTab: 'analytics',
    analyticsRange: 'today',
    oxtailCount: 6,
    activeItemForCustomizer: null,
    orders: [
        {
            id: 'JS-1092',
            date: '2026-11-27',
            time: '12:15 PM',
            hour: 12,
            customer: 'Marcus B.',
            phone: '(336) 555-0144',
            mode: 'schedule',
            scheduledFor: 'Today @ 1:15 PM',
            items: [
                { name: 'Beef Chopped Cheese', style: 'Stax Style 🔥', cheese: 'American', qty: 2, price: 14.99 },
                { name: 'Pineapple Kool-Aid: Blueberry Lemonade', qty: 2, price: 4.00 }
            ],
            subtotal: 37.98,
            fee: 1.00,
            tax: 2.63,
            total: 41.61,
            status: 'griddle'
        },
        {
            id: 'JS-1091',
            date: '2026-11-27',
            time: '12:08 PM',
            hour: 12,
            customer: 'Ashley K.',
            phone: '(336) 555-8821',
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Famous Oxtail Cheesesteak', style: 'Stax Style 🔥', qty: 1, price: 18.99 },
                { name: 'Fresh Seasoned Fries', qty: 1, price: 5.00 }
            ],
            subtotal: 23.99,
            fee: 0.00,
            tax: 1.62,
            total: 25.61,
            status: 'ready'
        },
        {
            id: 'JS-1090',
            date: '2026-11-27',
            time: '11:42 AM',
            hour: 11,
            customer: 'David R.',
            phone: '(336) 555-3290',
            mode: 'schedule',
            scheduledFor: 'Today @ 12:00 PM',
            items: [
                { name: 'Beef Chopped Cheese', style: 'Stax Style 🔥', qty: 1, price: 14.99 },
                { name: 'Pineapple Kool-Aid: Tropical Punch', qty: 1, price: 4.00 }
            ],
            subtotal: 18.99,
            fee: 1.00,
            tax: 1.35,
            total: 21.34,
            status: 'completed'
        },
        {
            id: 'JS-1089',
            date: '2026-11-27',
            time: '12:35 PM',
            hour: 12,
            customer: 'Trey M.',
            phone: '(336) 555-7119',
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Beef Chopped Cheese', style: 'Straight Up 🥪', qty: 1, price: 14.99 },
                { name: 'Stax Loaded Cheese Fries', qty: 1, price: 8.99 }
            ],
            subtotal: 23.98,
            fee: 0.00,
            tax: 1.62,
            total: 25.60,
            status: 'completed'
        },
        {
            id: 'JS-1088',
            date: '2026-11-27',
            time: '1:10 PM',
            hour: 13,
            customer: 'Elena V.',
            phone: '(336) 555-4921',
            mode: 'schedule',
            scheduledFor: 'Today @ 1:30 PM',
            items: [
                { name: 'Veggie Chopped Cheese', style: 'Veggie Stax 🥗', qty: 1, price: 14.99 },
                { name: 'Pineapple Kool-Aid: Blueberry Lemonade', qty: 1, price: 4.00 }
            ],
            subtotal: 18.99,
            fee: 1.00,
            tax: 1.35,
            total: 21.34,
            status: 'completed'
        },
        {
            id: 'JS-1087',
            date: '2026-11-27',
            time: '1:25 PM',
            hour: 13,
            customer: 'Corey S.',
            phone: '(336) 555-9081',
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Crispy Wings (6 pc)', style: 'Standard', qty: 2, price: 12.99 },
                { name: 'Fresh Seasoned Fries', qty: 1, price: 5.00 }
            ],
            subtotal: 30.98,
            fee: 0.00,
            tax: 2.09,
            total: 33.07,
            status: 'completed'
        },
        {
            id: 'JS-1086',
            date: '2026-11-27',
            time: '2:15 PM',
            hour: 14,
            customer: 'Jasmine W.',
            phone: '(336) 555-1478',
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Crispy Chicken Cutlet Sub', style: 'Stax Style 🔥', qty: 1, price: 11.99 },
                { name: 'Pineapple Kool-Aid: Jersey Sunset Swirl', qty: 1, price: 4.50 }
            ],
            subtotal: 16.49,
            fee: 0.00,
            tax: 1.11,
            total: 17.60,
            status: 'completed'
        },
        {
            id: 'JS-1085',
            date: '2026-11-27',
            time: '5:45 PM',
            hour: 17,
            customer: 'Brandon C.',
            phone: '(336) 555-6632',
            mode: 'schedule',
            scheduledFor: 'Today @ 6:15 PM',
            items: [
                { name: 'Famous Oxtail Cheesesteak', style: 'Stax Style 🔥', qty: 2, price: 18.99 },
                { name: 'Stax Loaded Cheese Fries', qty: 1, price: 8.99 },
                { name: 'Pineapple Kool-Aid: Tropical Punch', qty: 2, price: 4.00 }
            ],
            subtotal: 54.97,
            fee: 1.00,
            tax: 3.78,
            total: 59.75,
            status: 'completed'
        },
        {
            id: 'JS-1084',
            date: '2026-11-27',
            time: '6:10 PM',
            hour: 18,
            customer: 'Maya T.',
            phone: '(336) 555-9982',
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Beef Chopped Cheese', style: 'Stax Style 🔥', qty: 3, price: 14.99 },
                { name: 'Fresh Seasoned Fries', qty: 2, price: 5.00 },
                { name: 'Pineapple Kool-Aid: Blueberry Lemonade', qty: 3, price: 4.00 }
            ],
            subtotal: 66.97,
            fee: 0.00,
            tax: 4.52,
            total: 71.49,
            status: 'completed'
        },
        {
            id: 'JS-1083',
            date: '2026-11-27',
            time: '6:45 PM',
            hour: 18,
            customer: 'DeAndre L.',
            phone: '(336) 555-3341',
            mode: 'schedule',
            scheduledFor: 'Today @ 7:00 PM',
            items: [
                { name: 'All-Beef Jumbo Hot Dog', style: 'Stax Style 🔥', qty: 2, price: 10.99 },
                { name: 'Pineapple Kool-Aid: Jersey Sunset Swirl', qty: 2, price: 4.50 }
            ],
            subtotal: 30.98,
            fee: 1.00,
            tax: 2.16,
            total: 34.14,
            status: 'completed'
        },
        {
            id: 'JS-1082',
            date: '2026-11-27',
            time: '7:20 PM',
            hour: 19,
            customer: 'Alicia P.',
            phone: '(336) 555-8821', // repeat customer
            mode: 'walkup',
            scheduledFor: 'Walk-Up ASAP',
            items: [
                { name: 'Crispy Golden Fish Sub', style: 'Stax Style 🔥', qty: 1, price: 12.99 },
                { name: 'Fresh Seasoned Fries', qty: 1, price: 5.00 }
            ],
            subtotal: 17.99,
            fee: 0.00,
            tax: 1.21,
            total: 19.20,
            status: 'completed'
        }
    ]
};

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initSoundToggle();
    initTruckTracker();
    renderMenu();
    initStaxBuilder();
    initPreorderEngine();
    initKoolAidLab();
    initVotingSection();
    initCateringCalculator();
    initOwnerCommandCenter();
    updateCartUI();

    // Default scheduled date to today
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('schedule-date');
    if (dateInput) {
        dateInput.value = today;
        dateInput.min = today;
        state.scheduledDate = today;
    }
});

/* ==========================================================================
   SOUND SYSTEM INTEGRATION
   ========================================================================== */
function initSoundToggle() {
    const soundBtn = document.getElementById('sound-toggle-btn');
    if (!soundBtn) return;

    soundBtn.addEventListener('click', () => {
        const isMuted = window.sounds.toggleMute();
        state.soundEnabled = !isMuted;
        soundBtn.innerHTML = isMuted 
            ? '<i class="lucide-volume-x w-5 h-5 text-red-400"></i><span class="text-xs font-bold text-red-400">Sound: OFF</span>'
            : '<i class="lucide-volume-2 w-5 h-5 text-yellow-400 animate-pulse"></i><span class="text-xs font-bold text-yellow-400">Sound: ON</span>';
        lucide.createIcons();
    });

    // Reusable Service Bell Trigger
    window.triggerServiceBell = function() {
        if (window.sounds && window.sounds.playBell) {
            window.sounds.playBell();
        }
        showBellToast("🔔 DING! Service window is open! Welcome to Jersey Stax!");
        
        // Pop the bell visuals
        const bells = document.querySelectorAll('.service-bell-trigger, #service-bell-btn, #counter-bell-hotspot');
        bells.forEach(b => {
            b.classList.add('scale-125');
            setTimeout(() => b.classList.remove('scale-125'), 250);
        });

        // Smooth scroll down to interactive menu
        setTimeout(() => {
            const menuEl = document.getElementById('interactive-menu');
            if (menuEl) {
                menuEl.scrollIntoView({ behavior: 'smooth' });
            }
        }, 350);
    };

    // Attach to all service bell buttons
    document.querySelectorAll('.service-bell-trigger, #service-bell-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.triggerServiceBell();
        });
    });
}

function showBellToast(msg) {
    const toast = document.getElementById('bell-toast');
    if (!toast) return;
    toast.innerText = msg;
    toast.classList.remove('hidden', 'opacity-0');
    toast.classList.add('opacity-100');
    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.classList.add('hidden'), 400);
    }, 2800);
}

/* ==========================================================================
   LIVE GPS FOOD TRUCK TRACKER (Leaflet.js)
   ========================================================================== */
let mapInstance = null;
function initTruckTracker() {
    const mapElement = document.getElementById('truck-live-map');
    if (!mapElement || typeof L === 'undefined') return;

    const currentCoords = [36.0987, -80.2415]; // Winston-Salem Innovation Quarter

    mapInstance = L.map('truck-live-map', {
        center: currentCoords,
        zoom: 15,
        zoomControl: false,
        attributionControl: false
    });

    L.control.zoom({ position: 'topright' }).addTo(mapInstance);

    // Dark sleek map tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
    }).addTo(mapInstance);

    // Custom Royal Blue Truck Marker
    const truckIcon = L.divIcon({
        className: 'custom-truck-pin',
        html: `
            <div class="relative flex items-center justify-center">
                <div class="absolute w-12 h-12 rounded-full bg-blue-600/30 animate-ping"></div>
                <div class="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 to-blue-500 border-2 border-yellow-400 flex items-center justify-center shadow-2xl">
                    <span class="text-xl">🚚</span>
                </div>
            </div>
        `,
        iconSize: [48, 48],
        iconAnchor: [24, 24]
    });

    const marker = L.marker(currentCoords, { icon: truckIcon }).addTo(mapInstance);

    marker.bindPopup(`
        <div class="p-2 text-slate-900 font-sans">
            <div class="flex items-center gap-1.5 font-black text-blue-900 text-sm uppercase">
                <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Jersey Stax Food Truck
            </div>
            <div class="text-xs font-semibold text-slate-700 mt-1">Innovation Quarter • 401 E 4th St</div>
            <div class="text-[11px] text-amber-700 font-bold mt-0.5">Open Today: 11:30 AM - 8:30 PM</div>
            <a href="https://maps.google.com/?q=401+E+4th+St+Winston-Salem+NC" target="_blank" 
               class="mt-2 block text-center py-1 bg-blue-700 text-white rounded text-xs font-bold hover:bg-blue-800">
               Get Directions ➔
            </a>
        </div>
    `).openPopup();
}

/* ==========================================================================
   MENU RENDERING & STAX BUILDER
   ========================================================================== */
function renderMenu() {
    const grid = document.getElementById('menu-items-grid');
    if (!grid) return;

    const filtered = state.selectedCategory === 'all'
        ? MENU_DATA
        : MENU_DATA.filter(item => item.category === state.selectedCategory);

    grid.innerHTML = filtered.map(item => `
        <div class="group bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-yellow-400/60 transition-all duration-300 flex flex-col justify-between shadow-xl">
            <!-- Image Container -->
            <div class="relative h-56 overflow-hidden bg-slate-950">
                <img src="${item.image}" alt="${item.name}" 
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                     loading="lazy"
                     onerror="this.src='assets/images/truck-exterior.jpg'"/>
                
                <!-- Badge Tag -->
                <div class="absolute top-3 left-3">
                    <span class="text-xs px-2.5 py-1 rounded-full font-bold shadow-md ${item.badgeColor || 'bg-blue-600 text-white'}">
                        ${item.tag}
                    </span>
                </div>

                ${item.category === 'secret' ? `
                    <div class="absolute bottom-3 right-3 bg-red-600/95 text-white font-black text-xs px-2.5 py-1 rounded-lg backdrop-blur-sm border border-red-400">
                        🔥 Only ${state.oxtailCount} Left Today!
                    </div>
                ` : ''}

                <div class="absolute bottom-3 left-3 bg-black/85 backdrop-blur-sm text-yellow-400 font-bebas text-2xl px-3 py-0.5 rounded-lg border border-yellow-400/40">
                    $${item.price.toFixed(2)}
                </div>
            </div>

            <!-- Content Area -->
            <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <h3 class="font-outfit text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                        ${item.name}
                    </h3>
                    <p class="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed">
                        ${item.description}
                    </p>
                </div>

                <div class="mt-5 pt-4 border-t border-slate-800/80 flex items-center gap-2">
                    <button onclick="openCustomizerModal('${item.id}')"
                            class="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2">
                        <span>Customize & Stax</span>
                        <i class="lucide-layers w-4 h-4 text-yellow-400"></i>
                    </button>
                    <button onclick="quickAddToCart('${item.id}')"
                            title="Quick Add with default options"
                            class="p-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black transition-all shadow-md">
                        <i class="lucide-plus w-5 h-5"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

// Category Filter Tabs
function setMenuCategory(cat, btnElement) {
    state.selectedCategory = cat;
    document.querySelectorAll('.menu-category-btn').forEach(btn => {
        btn.classList.remove('bg-yellow-400', 'text-slate-950', 'border-yellow-400');
        btn.classList.add('bg-slate-900', 'text-slate-300', 'border-slate-800');
    });
    if (btnElement) {
        btnElement.classList.remove('bg-slate-900', 'text-slate-300', 'border-slate-800');
        btnElement.classList.add('bg-yellow-400', 'text-slate-950', 'border-yellow-400');
    }
    renderMenu();
}

/* ==========================================================================
   INTERACTIVE STAX BUILDER MODAL WITH LIVE INGREDIENT VISUALIZER
   ========================================================================== */
/* ==========================================================================
   INTERACTIVE STAX BUILDER & LIVE CROSS-SECTION VISUALIZER
   Specialized rendering for Entrees, Drinks (24oz Cups), Sides & Gourmet Platters
   ========================================================================== */
function initStaxBuilder() {
    let curQty = 1;

    window.openCustomizerModal = function(itemId) {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (!item) return;
        state.activeItemForCustomizer = item;
        curQty = 1;

        const modal = document.getElementById('customizer-modal');
        const modalBody = document.getElementById('customizer-modal-body');
        if (!modal || !modalBody) return;

        const isDrink = item.category === 'drinks';
        const isSide = item.category === 'sides';
        const isPlatter = item.category === 'secret' && !item.allowStyleChoice;

        let bodyHtml = '';

        if (isDrink) {
            bodyHtml = renderDrinkCustomizerHtml(item);
        } else if (isSide) {
            bodyHtml = renderSideCustomizerHtml(item);
        } else if (isPlatter) {
            bodyHtml = renderPlatterCustomizerHtml(item);
        } else {
            bodyHtml = renderEntreeCustomizerHtml(item);
        }

        modalBody.innerHTML = bodyHtml;

        // Attach listeners based on item category
        if (isDrink) {
            modalBody.querySelectorAll('input[name="custom-ice"]').forEach(el => {
                el.addEventListener('change', () => {
                    window.sounds?.playSizzle();
                    updateLiveStaxVisualizer();
                });
            });
        } else if (!isSide && !isPlatter) {
            modalBody.querySelectorAll('input[name="custom-style"]').forEach(el => {
                el.addEventListener('change', () => {
                    window.sounds?.playSizzle();
                    updateLiveStaxVisualizer();
                });
            });
            const cheeseSelect = document.getElementById('custom-cheese');
            if (cheeseSelect) {
                cheeseSelect.addEventListener('change', () => {
                    window.sounds?.playSizzle();
                    updateLiveStaxVisualizer();
                });
            }
        }

        modalBody.querySelectorAll('input[name="custom-condiment"]').forEach(el => {
            el.addEventListener('change', () => {
                window.sounds?.playSizzle();
                updateLiveStaxVisualizer();
            });
        });

        const notesInput = document.getElementById('custom-notes');
        if (notesInput) {
            notesInput.addEventListener('input', () => {
                updateLiveStaxVisualizer();
            });
        }

        // Initialize visualizer with current selections
        updateLiveStaxVisualizer();

        modal.classList.remove('hidden');
        lucide.createIcons();
    };

    // 1. DRINK CUSTOMIZER HTML (24oz Cup Experience)
    function renderDrinkCustomizerHtml(item) {
        const iceOptions = item.iceOptions || ["Regular Ice (Crisp & Frosty)", "Light Ice (Extra Kool-Aid)", "Extra Cracked Ice", "No Ice (Chilled Liquid Only)"];
        const garnishes = item.condimentOptions || ["Fresh Lemon Wheel", "Extra Pineapple Infusion"];

        return `
            <div class="flex flex-col lg:flex-row gap-6">
                <!-- Left: 24oz Cold Cup Infusion Visualizer -->
                <div class="lg:w-5/12 flex flex-col items-center">
                    <div class="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden border-2 border-yellow-400/50 shadow-xl bg-slate-950">
                        <img id="builder-preview-img" src="${item.image}" alt="${item.name}" 
                             class="w-full h-full object-cover transition-all duration-300"
                             onerror="this.src='assets/images/jersey-stax-menu-flyer.jpg'"/>
                        <div id="builder-style-badge" class="absolute top-2 left-2 ${item.badgeColor || 'bg-blue-600 text-white'} font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow-lg">
                            ${item.tag}
                        </div>
                        <div class="absolute bottom-2 left-2 bg-black/85 text-yellow-400 font-bebas text-xl px-2.5 py-0.5 rounded border border-yellow-400/30">
                            24oz Commemorative Cup: $${item.price.toFixed(2)}
                        </div>
                    </div>

                    <!-- Visualizer Container -->
                    <div class="w-full mt-4 bg-slate-900/90 rounded-2xl p-3.5 border-2 border-yellow-400/30 shadow-xl">
                        <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                            <div class="flex items-center gap-1.5 text-yellow-400 text-xs font-black uppercase tracking-wider">
                                <span>🥤</span> <span>24oz Chill & Infusion Visualizer</span>
                            </div>
                            <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping"></span> Real-Time Pour
                            </span>
                        </div>

                        <div id="stax-visual-layers" class="space-y-1.5">
                            <!-- Populated by updateDrinkVisualizer() -->
                        </div>

                        <div class="mt-3 pt-2.5 border-t border-slate-800">
                            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                                <span>Cold Station Drink Ticket:</span>
                                <span class="text-sky-400 text-[8px] font-mono">LIVE FEED</span>
                            </div>
                            <div id="stax-ticket-preview" class="text-[10px] font-mono p-2 rounded-lg bg-black/90 border border-slate-800 text-yellow-300 leading-tight">
                                Generating drink ticket...
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Drink Steps & Add To Cart -->
                <div class="lg:w-7/12 flex flex-col justify-between space-y-4">
                    <div>
                        <div class="flex items-start justify-between">
                            <div>
                                <span class="text-xs px-2.5 py-0.5 rounded font-black ${item.badgeColor || 'bg-blue-600 text-white'}">
                                    ${item.tag}
                                </span>
                                <h3 class="text-2xl sm:text-3xl font-black text-white font-outfit mt-1">${item.name}</h3>
                            </div>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5">${item.description}</p>
                    </div>

                    <!-- Step 1: Select Ice Level (Radio Buttons - Single Select) -->
                    <div class="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
                        <div class="flex items-center justify-between mb-2">
                            <label class="text-xs font-black text-yellow-400 uppercase tracking-wider">
                                Step 1: Choose Ice Level
                            </label>
                            <span class="text-[10px] text-sky-400 font-semibold">Single Selection Only</span>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${iceOptions.map((ice, idx) => `
                                <label class="flex items-center gap-2.5 p-2 rounded-lg border border-slate-800 hover:border-yellow-400/50 bg-slate-950 cursor-pointer transition-colors">
                                    <input type="radio" name="custom-ice" value="${ice}" ${idx === 0 ? 'checked' : ''} 
                                           class="w-4 h-4 text-yellow-400 focus:ring-yellow-400">
                                    <span class="text-xs font-bold text-white">${ice}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Step 2: Fruit Garnishes & Sweet Infusions (Checkboxes) -->
                    <div class="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                            <span>Step 2: Fruit Garnishes & Sweet Infusions</span>
                            <span class="text-[10px] text-emerald-400">Check to Add</span>
                        </label>
                        <div class="grid grid-cols-2 gap-2 text-xs">
                            ${garnishes.map(g => `
                                <label class="flex items-center gap-2 p-2 bg-slate-950/80 rounded-lg border border-slate-800 hover:border-slate-700 cursor-pointer text-slate-300 hover:text-white transition-colors">
                                    <input type="checkbox" name="custom-condiment" value="${g}" checked class="rounded text-yellow-400 focus:ring-yellow-400 w-4 h-4">
                                    <span class="text-[11px] font-medium">${g}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Drink Prep Instructions -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                            Special Drink Instructions
                        </label>
                        <input type="text" id="custom-notes" placeholder="e.g. Less sweet, extra cracked ice, side cup of ice" 
                               class="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:border-yellow-400">
                    </div>

                    <!-- Quantity, Cancel & Add to Cart -->
                    <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                        <button type="button" onclick="closeCustomizerModal()" 
                                class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-colors shadow">
                            Cancel
                        </button>
                        <div class="flex items-center border border-slate-700 rounded-xl overflow-hidden bg-slate-900">
                            <button onclick="decrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">-</button>
                            <span id="custom-qty-val" class="px-3 py-2 text-xs font-black text-yellow-400 min-w-[28px] text-center">1</span>
                            <button onclick="incrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">+</button>
                        </div>

                        <button onclick="confirmStaxToCart()"
                                class="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
                            <span>Add Drink To Bag</span>
                            <span id="custom-btn-price" class="bg-black/20 px-2 py-0.5 rounded text-xs">$${item.price.toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // 2. SIDES & WINGS CUSTOMIZER HTML (Fryer Basket Experience)
    function renderSideCustomizerHtml(item) {
        const condiments = item.condimentOptions || ["Side Secret Sauce (+$0.75)", "Side Cheese Sauce (+$1.25)", "Ketchup", "Ranch"];

        return `
            <div class="flex flex-col lg:flex-row gap-6">
                <!-- Left: Fryer Basket Visualizer -->
                <div class="lg:w-5/12 flex flex-col items-center">
                    <div class="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden border-2 border-yellow-400/50 shadow-xl bg-slate-950">
                        <img id="builder-preview-img" src="${item.image}" alt="${item.name}" 
                             class="w-full h-full object-cover transition-all duration-300"
                             onerror="this.src='assets/images/jersey-stax-menu-flyer.jpg'"/>
                        <div id="builder-style-badge" class="absolute top-2 left-2 ${item.badgeColor || 'bg-amber-400 text-black'} font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow-lg">
                            ${item.tag}
                        </div>
                        <div class="absolute bottom-2 left-2 bg-black/85 text-yellow-400 font-bebas text-xl px-2.5 py-0.5 rounded border border-yellow-400/30">
                            Basket: $${item.price.toFixed(2)}
                        </div>
                    </div>

                    <!-- Visualizer Container -->
                    <div class="w-full mt-4 bg-slate-900/90 rounded-2xl p-3.5 border-2 border-yellow-400/30 shadow-xl">
                        <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                            <div class="flex items-center gap-1.5 text-yellow-400 text-xs font-black uppercase tracking-wider">
                                <span>🍟</span> <span>Fryer Basket Visualizer</span>
                            </div>
                            <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span> Fresh Out Fryer
                            </span>
                        </div>

                        <div id="stax-visual-layers" class="space-y-1.5">
                            <!-- Populated by updateSideVisualizer() -->
                        </div>

                        <div class="mt-3 pt-2.5 border-t border-slate-800">
                            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                                <span>Fryer Station Ticket:</span>
                                <span class="text-amber-400 text-[8px] font-mono">LIVE FEED</span>
                            </div>
                            <div id="stax-ticket-preview" class="text-[10px] font-mono p-2 rounded-lg bg-black/90 border border-slate-800 text-yellow-300 leading-tight">
                                Generating fryer ticket...
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Side Steps & Add To Cart -->
                <div class="lg:w-7/12 flex flex-col justify-between space-y-4">
                    <div>
                        <div>
                            <span class="text-xs px-2.5 py-0.5 rounded font-black ${item.badgeColor || 'bg-amber-400 text-black'}">
                                ${item.tag}
                            </span>
                            <h3 class="text-2xl sm:text-3xl font-black text-white font-outfit mt-1">${item.name}</h3>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5">${item.description}</p>
                    </div>

                    <!-- Step 1: Sauces, Dips & Add-ons -->
                    <div class="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                            <span>Sauces, Dips & Toppings</span>
                            <span class="text-[10px] text-emerald-400">Check to Add</span>
                        </label>
                        <div class="grid grid-cols-2 gap-2 text-xs">
                            ${condiments.map(d => `
                                <label class="flex items-center gap-2 p-2 bg-slate-950/80 rounded-lg border border-slate-800 hover:border-slate-700 cursor-pointer text-slate-300 hover:text-white transition-colors">
                                    <input type="checkbox" name="custom-condiment" value="${d}" checked class="rounded text-yellow-400 focus:ring-yellow-400 w-4 h-4">
                                    <span class="text-[11px] font-medium">${d}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Fryer Special Instructions -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                            Fryer Special Instructions
                        </label>
                        <input type="text" id="custom-notes" placeholder="e.g. Extra crispy fries, sauces on side, light seasoning" 
                               class="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:border-yellow-400">
                    </div>

                    <!-- Quantity, Cancel & Add to Cart -->
                    <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                        <button type="button" onclick="closeCustomizerModal()" 
                                class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-colors shadow">
                            Cancel
                        </button>
                        <div class="flex items-center border border-slate-700 rounded-xl overflow-hidden bg-slate-900">
                            <button onclick="decrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">-</button>
                            <span id="custom-qty-val" class="px-3 py-2 text-xs font-black text-yellow-400 min-w-[28px] text-center">1</span>
                            <button onclick="incrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">+</button>
                        </div>

                        <button onclick="confirmStaxToCart()"
                                class="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
                            <span>Add To Stax Bag</span>
                            <span id="custom-btn-price" class="bg-black/20 px-2 py-0.5 rounded text-xs">$${item.price.toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // 3. GOURMET PLATTER CUSTOMIZER HTML (Secret Menu Experience)
    function renderPlatterCustomizerHtml(item) {
        const condiments = item.condimentOptions || ["Grated Parmesan", "Fresh Scallions", "Extra Garlic Toast (+$1.50)"];

        return `
            <div class="flex flex-col lg:flex-row gap-6">
                <!-- Left: Chef's Platter Visualizer -->
                <div class="lg:w-5/12 flex flex-col items-center">
                    <div class="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden border-2 border-yellow-400/50 shadow-xl bg-slate-950">
                        <img id="builder-preview-img" src="${item.image}" alt="${item.name}" 
                             class="w-full h-full object-cover transition-all duration-300"
                             onerror="this.src='assets/images/jersey-stax-menu-flyer.jpg'"/>
                        <div id="builder-style-badge" class="absolute top-2 left-2 ${item.badgeColor || 'bg-amber-500 text-black'} font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow-lg">
                            ${item.tag}
                        </div>
                        <div class="absolute bottom-2 left-2 bg-black/85 text-yellow-400 font-bebas text-xl px-2.5 py-0.5 rounded border border-yellow-400/30">
                            Chef's Platter: $${item.price.toFixed(2)}
                        </div>
                    </div>

                    <!-- Visualizer Container -->
                    <div class="w-full mt-4 bg-slate-900/90 rounded-2xl p-3.5 border-2 border-yellow-400/30 shadow-xl">
                        <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                            <div class="flex items-center gap-1.5 text-yellow-400 text-xs font-black uppercase tracking-wider">
                                <span>👑</span> <span>Chef's Platter Visualizer</span>
                            </div>
                            <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span> Slow-Braised
                            </span>
                        </div>

                        <div id="stax-visual-layers" class="space-y-1.5">
                            <!-- Populated by updatePlatterVisualizer() -->
                        </div>

                        <div class="mt-3 pt-2.5 border-t border-slate-800">
                            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                                <span>Catering Chef Ticket:</span>
                                <span class="text-amber-400 text-[8px] font-mono">LIVE FEED</span>
                            </div>
                            <div id="stax-ticket-preview" class="text-[10px] font-mono p-2 rounded-lg bg-black/90 border border-slate-800 text-yellow-300 leading-tight">
                                Generating chef ticket...
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Platter Steps & Add To Cart -->
                <div class="lg:w-7/12 flex flex-col justify-between space-y-4">
                    <div>
                        <div>
                            <span class="text-xs px-2.5 py-0.5 rounded font-black ${item.badgeColor || 'bg-amber-500 text-black'}">
                                ${item.tag}
                            </span>
                            <h3 class="text-2xl sm:text-3xl font-black text-white font-outfit mt-1">${item.name}</h3>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5">${item.description}</p>
                    </div>

                    <!-- Step 1: Platter Accompaniments & Garnishes -->
                    <div class="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                            <span>Platter Accompaniments & Garnishes</span>
                            <span class="text-[10px] text-emerald-400">Check to Include</span>
                        </label>
                        <div class="grid grid-cols-2 gap-2 text-xs">
                            ${condiments.map(d => `
                                <label class="flex items-center gap-2 p-2 bg-slate-950/80 rounded-lg border border-slate-800 hover:border-slate-700 cursor-pointer text-slate-300 hover:text-white transition-colors">
                                    <input type="checkbox" name="custom-condiment" value="${d}" checked class="rounded text-yellow-400 focus:ring-yellow-400 w-4 h-4">
                                    <span class="text-[11px] font-medium">${d}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Chef's Special Instructions -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                            Chef's Special Preparation Notes
                        </label>
                        <input type="text" id="custom-notes" placeholder="e.g. Extra jerk heat, extra pan gravy, fork & knife included" 
                               class="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:border-yellow-400">
                    </div>

                    <!-- Quantity, Cancel & Add to Cart -->
                    <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                        <button type="button" onclick="closeCustomizerModal()" 
                                class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-colors shadow">
                            Cancel
                        </button>
                        <div class="flex items-center border border-slate-700 rounded-xl overflow-hidden bg-slate-900">
                            <button onclick="decrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">-</button>
                            <span id="custom-qty-val" class="px-3 py-2 text-xs font-black text-yellow-400 min-w-[28px] text-center">1</span>
                            <button onclick="incrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">+</button>
                        </div>

                        <button onclick="confirmStaxToCart()"
                                class="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
                            <span>Add Platter To Bag</span>
                            <span id="custom-btn-price" class="bg-black/20 px-2 py-0.5 rounded text-xs">$${item.price.toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // 4. ENTREES & SUBS CUSTOMIZER HTML (Signature Stax Hero Experience)
    function renderEntreeCustomizerHtml(item) {
        return `
            <div class="flex flex-col lg:flex-row gap-6">
                <!-- Left: Live Item Preview & Physical Ingredient Stacker -->
                <div class="lg:w-5/12 flex flex-col items-center">
                    <div class="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden border-2 border-yellow-400/50 shadow-xl bg-slate-950">
                        <img id="builder-preview-img" src="${item.image}" alt="${item.name}" 
                             class="w-full h-full object-cover transition-all duration-300"
                             onerror="this.src='assets/images/jersey-stax-menu-flyer.jpg'"/>
                        <div id="builder-style-badge" class="absolute top-2 left-2 bg-yellow-400 text-black font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow-lg">
                            ${item.tag}
                        </div>
                        <div class="absolute bottom-2 left-2 bg-black/85 text-yellow-400 font-bebas text-xl px-2.5 py-0.5 rounded border border-yellow-400/30">
                            Base: $${item.price.toFixed(2)}
                        </div>
                    </div>

                    <!-- THE LIVE STAX CROSS-SECTION VISUALIZER -->
                    <div class="w-full mt-4 bg-slate-900/90 rounded-2xl p-3.5 border-2 border-yellow-400/30 shadow-xl">
                        <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                            <div class="flex items-center gap-1.5 text-yellow-400 text-xs font-black uppercase tracking-wider">
                                <span>🍔</span> <span>Live Stax Visualizer</span>
                            </div>
                            <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Real-Time Layering
                            </span>
                        </div>

                        <div id="stax-visual-layers" class="space-y-1.5">
                            <!-- Injected dynamically by updateEntreeVisualizer() -->
                        </div>

                        <div class="mt-3 pt-2.5 border-t border-slate-800">
                            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                                <span>Flat-Top Griddle Ticket:</span>
                                <span class="text-amber-400 text-[8px] font-mono">LIVE FEED</span>
                            </div>
                            <div id="stax-ticket-preview" class="text-[10px] font-mono p-2 rounded-lg bg-black/90 border border-slate-800 text-yellow-300 leading-tight">
                                Generating ticket...
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Customizer Steps & Add To Cart -->
                <div class="lg:w-7/12 flex flex-col justify-between space-y-4">
                    <div>
                        <div class="flex items-start justify-between">
                            <div>
                                <span class="text-xs px-2.5 py-0.5 rounded font-black ${item.badgeColor || 'bg-blue-600 text-white'}">
                                    ${item.tag}
                                </span>
                                <h3 class="text-2xl sm:text-3xl font-black text-white font-outfit mt-1">${item.name}</h3>
                            </div>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5">${item.description}</p>
                    </div>

                    ${item.allowStyleChoice && item.styles ? `
                        <!-- Step 1: Choose Your Style -->
                        <div class="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                            <div class="flex items-center justify-between mb-2">
                                <label class="text-xs font-black text-yellow-400 uppercase tracking-wider">
                                    Step 1: Choose Your Style
                                </label>
                                <span class="text-[10px] text-slate-400 font-semibold">Toggles bread & fries visual</span>
                            </div>
                            <div class="space-y-2">
                                ${item.styles.map((style, idx) => `
                                    <label class="flex items-center gap-3 p-2.5 rounded-lg border border-slate-800 hover:border-yellow-400/50 bg-slate-950 cursor-pointer transition-colors">
                                        <input type="radio" name="custom-style" value="${style.name}" ${idx === 0 ? 'checked' : ''} 
                                               class="w-4 h-4 text-yellow-400 focus:ring-yellow-400">
                                        <div class="flex-1">
                                            <div class="text-xs font-bold text-white flex items-center justify-between">
                                                <span>${style.name}</span>
                                                ${style.name.includes('Stax Style') ? '<span class="text-[10px] bg-yellow-400 text-black px-1.5 py-0.2 rounded font-black">SIGNATURE</span>' : ''}
                                            </div>
                                            <div class="text-[11px] text-slate-400">${style.desc}</div>
                                        </div>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}

                    ${item.cheeseOptions ? `
                        <!-- Cheese Preference -->
                        <div class="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                            <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                                <span>Cheese Preference</span>
                                <span class="text-[10px] text-yellow-400">Updates cheese blanket layer</span>
                            </label>
                            <select id="custom-cheese" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400">
                                ${item.cheeseOptions.map(ch => `<option value="${ch}">${ch}</option>`).join('')}
                            </select>
                        </div>
                    ` : ''}

                    ${item.condimentOptions ? `
                        <!-- Sauces & Toppings -->
                        <div class="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                            <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                                <span>Sauces & Toppings (Check to Add / Uncheck to Remove)</span>
                                <span class="text-[10px] text-emerald-400">Real-time checkmarks</span>
                            </label>
                            <div class="grid grid-cols-2 gap-2 text-xs">
                                ${item.condimentOptions.map(cond => `
                                    <label class="flex items-center gap-2 p-2 bg-slate-950/80 rounded-lg border border-slate-800 hover:border-slate-700 cursor-pointer text-slate-300 hover:text-white transition-colors">
                                        <input type="checkbox" name="custom-condiment" value="${cond}" checked class="rounded text-yellow-400 focus:ring-yellow-400 w-4 h-4">
                                        <span class="text-[11px] font-medium">${cond}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <!-- Griddle Special Instructions -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                            Griddle Cook Notes
                        </label>
                        <input type="text" id="custom-notes" placeholder="e.g. Extra secret sauce, grilled onions well done, etc." 
                               class="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:border-yellow-400">
                    </div>

                    <!-- Quantity, Cancel & Add to Cart -->
                    <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                        <button type="button" onclick="closeCustomizerModal()" 
                                class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-colors shadow">
                            Cancel
                        </button>
                        <div class="flex items-center border border-slate-700 rounded-xl overflow-hidden bg-slate-900">
                            <button onclick="decrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">-</button>
                            <span id="custom-qty-val" class="px-3 py-2 text-xs font-black text-yellow-400 min-w-[28px] text-center">1</span>
                            <button onclick="incrementCustomQty()" class="px-3.5 py-2 text-slate-400 hover:text-white font-bold text-base transition-colors">+</button>
                        </div>

                        <button onclick="confirmStaxToCart()"
                                class="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
                            <span>Add To Stax Bag</span>
                            <span id="custom-btn-price" class="bg-black/20 px-2 py-0.5 rounded text-xs">$${item.price.toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // MAIN VISUALIZER ROUTER
    function updateLiveStaxVisualizer() {
        const item = state.activeItemForCustomizer;
        if (!item) return;

        if (item.category === 'drinks') {
            updateDrinkVisualizer(item);
        } else if (item.category === 'sides') {
            updateSideVisualizer(item);
        } else if (item.category === 'secret' && !item.allowStyleChoice) {
            updatePlatterVisualizer(item);
        } else {
            updateEntreeVisualizer(item);
        }
    }

    // DRINK VISUALIZER RENDERER
    function updateDrinkVisualizer(item) {
        const iceEl = document.querySelector('input[name="custom-ice"]:checked');
        const selectedIce = iceEl ? iceEl.value : (item.iceOptions ? item.iceOptions[0] : 'Regular Ice');

        const allCondInputs = document.querySelectorAll('input[name="custom-condiment"]');
        const checkedCondiments = Array.from(document.querySelectorAll('input[name="custom-condiment"]:checked')).map(c => c.value);

        const layersContainer = document.getElementById('stax-visual-layers');
        if (!layersContainer) return;

        let liquidName = 'Electric Sapphire Blue Lemonade Kool-Aid';
        let liquidGradient = 'from-blue-600 via-sky-600 to-indigo-800 text-white';
        let liquidIcon = '🫐';
        if (item.id === 'pineapple-koolaid-tropical') {
            liquidName = 'Golden Crushed Tropical Pineapple Kool-Aid';
            liquidGradient = 'from-yellow-500 via-amber-500 to-orange-600 text-black font-extrabold';
            liquidIcon = '🍍';
        } else if (item.id === 'pineapple-koolaid-swirl') {
            liquidName = 'Tie-Dye Sunset Swirl (Blueberry + Tropical Punch)';
            liquidGradient = 'from-blue-600 via-purple-600 to-red-500 text-white';
            liquidIcon = '🌅';
        }

        const isNoIce = selectedIce.toLowerCase().includes('no ice');

        let layersHtml = `
            <!-- Top Lid & Straw -->
            <div class="p-2 rounded-lg bg-sky-950/60 border border-sky-500/40 text-sky-200 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🥤</span> <span>Frosted Dome Lid & Clear Straw</span></span>
                <span class="text-[9px] font-black uppercase bg-sky-900 text-sky-300 px-1.5 py-0.5 rounded">ICE COLD</span>
            </div>

            <!-- Dynamic Ice Layer -->
            <div class="p-2 rounded-lg ${isNoIce ? 'bg-slate-900 border border-slate-800 text-slate-500' : 'bg-cyan-950/80 border border-cyan-500/50 text-cyan-200'} flex items-center justify-between text-xs">
                <span class="flex items-center gap-2">
                    <span>🧊</span> 
                    <span>${selectedIce}</span>
                </span>
                <span class="text-[9px] font-black uppercase ${isNoIce ? 'bg-slate-800 text-slate-400' : 'bg-cyan-400 text-black'} px-1.5 py-0.5 rounded">
                    ${isNoIce ? 'ROOM TEMP' : 'FROSTY'}
                </span>
            </div>
        `;

        // Garnishes & Infusions
        if (allCondInputs.length > 0) {
            layersHtml += `
                <div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 space-y-1">
                    <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                        <span>Fruit Garnishes & Infusions:</span>
                        <span class="text-slate-500 text-[8px]">Tap badge to toggle</span>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${Array.from(allCondInputs).map(input => {
                            const name = input.value;
                            const isChecked = input.checked;
                            const icon = name.toLowerCase().includes('lemon') ? '🍋'
                                : name.toLowerCase().includes('pineapple') ? '🍍'
                                : name.toLowerCase().includes('fruit') ? '🍒'
                                : '✨';
                            if (isChecked) {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold cursor-pointer hover:bg-emerald-900 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-emerald-400 font-black">✓</span>
                                    </span>
                                `;
                            } else {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-950/40 border border-red-900/60 text-red-400/80 text-[10px] font-bold line-through cursor-pointer hover:bg-red-900/50 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-red-400 font-black">✕</span>
                                    </span>
                                `;
                            }
                        }).join('')}
                    </div>
                </div>
            `;
        }

        // Liquid Layer
        layersHtml += `
            <div class="p-2.5 rounded-lg bg-gradient-to-r ${liquidGradient} shadow-md flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>${liquidIcon}</span> <span>${liquidName}</span></span>
                <span class="text-[9px] font-black uppercase bg-black/40 text-white px-2 py-0.5 rounded backdrop-blur-sm">
                    24oz CHILLED
                </span>
            </div>

            <!-- Commemorative Cup Base -->
            <div class="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🏆</span> <span>Righteous Eatz 24oz Commemorative Cup</span></span>
                <span class="text-[9px] font-mono text-yellow-400">AUTHENTIC JERSEY</span>
            </div>
        `;

        layersContainer.innerHTML = layersHtml;

        // Drink Station Ticket
        const ticketEl = document.getElementById('stax-ticket-preview');
        if (ticketEl) {
            const ticketParts = [];
            ticketParts.push(`DRINK: ${item.name.toUpperCase()}`);
            ticketParts.push(`ICE: ${selectedIce}`);
            if (checkedCondiments.length > 0) ticketParts.push(`GARNISH: ${checkedCondiments.join(', ')}`);
            const notesEl = document.getElementById('custom-notes');
            if (notesEl && notesEl.value.trim()) ticketParts.push(`NOTE: ${notesEl.value.trim()}`);
            ticketEl.innerText = ticketParts.join(' • ');
        }
    }

    // SIDE VISUALIZER RENDERER
    function updateSideVisualizer(item) {
        const allCondInputs = document.querySelectorAll('input[name="custom-condiment"]');
        const checkedCondiments = Array.from(document.querySelectorAll('input[name="custom-condiment"]:checked')).map(c => c.value);

        const layersContainer = document.getElementById('stax-visual-layers');
        if (!layersContainer) return;

        let foodIcon = '🍟';
        let foodName = item.name;
        if (item.id === 'honey-bbq-wings') {
            foodIcon = '🍗';
            foodName = '6 Jumbo Wings Glazed in Sweet Honey BBQ';
        } else if (item.id === 'jerk-wings') {
            foodIcon = '🔥';
            foodName = '6 Jumbo Wings in Spicy Jamaican Jerk Glaze';
        } else if (item.id === 'loaded-fries') {
            foodIcon = '🍟';
            foodName = 'Mountain of Seasoned Fries with Warm Melted Cheese & Meat';
        } else if (item.id.includes('bowl')) {
            foodIcon = '🥣';
            foodName = 'Crispy Seasoned Fries Bowl with Chopped Protein & Cheese';
        } else if (item.id === 'seasoned-fries') {
            foodIcon = '🍟';
            foodName = 'Crispy Fresh-Cut Seasoned Fries in Proprietary Jersey Blend';
        }

        let layersHtml = `
            <!-- Hot Food Layer -->
            <div class="p-2.5 rounded-lg bg-amber-950/80 border border-amber-500/50 text-amber-200 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>${foodIcon}</span> <span>${foodName}</span></span>
                <span class="text-[9px] font-black uppercase bg-amber-400 text-black px-1.5 py-0.5 rounded">
                    HOT OUT FRYER
                </span>
            </div>
        `;

        // Sauces & Dips Badges
        if (allCondInputs.length > 0) {
            layersHtml += `
                <div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 space-y-1">
                    <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                        <span>Sauces & Dips Included:</span>
                        <span class="text-slate-500 text-[8px]">Tap badge to toggle</span>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${Array.from(allCondInputs).map(input => {
                            const name = input.value;
                            const isChecked = input.checked;
                            const icon = name.toLowerCase().includes('cheese') ? '🧀'
                                : name.toLowerCase().includes('ranch') || name.toLowerCase().includes('blue') ? '🥣'
                                : name.toLowerCase().includes('jalape') ? '🌶️'
                                : name.toLowerCase().includes('bacon') ? '🥓'
                                : '🥫';
                            if (isChecked) {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold cursor-pointer hover:bg-emerald-900 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-emerald-400 font-black">✓</span>
                                    </span>
                                `;
                            } else {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-950/40 border border-red-900/60 text-red-400/80 text-[10px] font-bold line-through cursor-pointer hover:bg-red-900/50 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-red-400 font-black">✕</span>
                                    </span>
                                `;
                            }
                        }).join('')}
                    </div>
                </div>
            `;
        }

        // Basket Base
        layersHtml += `
            <div class="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🗞️</span> <span>Wax Paper Lined Red Diner Basket</span></span>
                <span class="text-[9px] font-mono text-yellow-400">SERVED PIPING HOT</span>
            </div>
        `;

        layersContainer.innerHTML = layersHtml;

        // Side Ticket
        const ticketEl = document.getElementById('stax-ticket-preview');
        if (ticketEl) {
            const ticketParts = [];
            ticketParts.push(`SIDE: ${item.name.toUpperCase()}`);
            if (checkedCondiments.length > 0) ticketParts.push(`DIPS: ${checkedCondiments.join(', ')}`);
            const notesEl = document.getElementById('custom-notes');
            if (notesEl && notesEl.value.trim()) ticketParts.push(`NOTE: ${notesEl.value.trim()}`);
            ticketEl.innerText = ticketParts.join(' • ');
        }
    }

    // PLATTER VISUALIZER RENDERER
    function updatePlatterVisualizer(item) {
        const allCondInputs = document.querySelectorAll('input[name="custom-condiment"]');
        const checkedCondiments = Array.from(document.querySelectorAll('input[name="custom-condiment"]:checked')).map(c => c.value);

        const layersContainer = document.getElementById('stax-visual-layers');
        if (!layersContainer) return;

        let mainMeat = '👑 8-Hour Braised Tender Shredded Oxtail (Rich Jus)';
        let mainSide = '🍝 Creamy Caribbean Jerk Alfredo Penne with Sweet Peppers';
        if (item.id === 'braised-lamb-chops') {
            mainMeat = '🥩 Herb-Garlic Grilled Lamb Chops with Rosemary Jus';
            mainSide = '🥔 Savory Garlic Butter Mashed Potatoes & Greens';
        }

        let layersHtml = `
            <!-- Tender Braised Protein -->
            <div class="p-2.5 rounded-lg bg-amber-950/90 border border-amber-500/50 text-amber-100 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>👑</span> <span>${mainMeat}</span></span>
                <span class="text-[9px] font-black uppercase bg-red-600 text-white px-1.5 py-0.5 rounded">GOURMET CUT</span>
            </div>

            <!-- Creamy Alfredo / Pasta Bed -->
            <div class="p-2 rounded-lg bg-orange-950/60 border border-orange-500/40 text-orange-200 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🍝</span> <span>${mainSide}</span></span>
                <span class="text-[9px] font-black uppercase bg-amber-400 text-black px-1.5 py-0.5 rounded">MADE FRESH</span>
            </div>

            <!-- Toasted Garlic Bread -->
            <div class="p-2 rounded-lg bg-amber-900/40 border border-amber-600/40 text-amber-200 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🥖</span> <span>Warm Buttered Garlic Toast Slice</span></span>
                <span class="text-[9px] font-black uppercase bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">GOLDEN CRUST</span>
            </div>
        `;

        // Garnishes
        if (allCondInputs.length > 0) {
            layersHtml += `
                <div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 space-y-1">
                    <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                        <span>Platter Add-ons & Garnishes:</span>
                        <span class="text-slate-500 text-[8px]">Tap badge to toggle</span>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${Array.from(allCondInputs).map(input => {
                            const name = input.value;
                            const isChecked = input.checked;
                            if (isChecked) {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold cursor-pointer hover:bg-emerald-900 transition-all">
                                        <span>✨</span>
                                        <span>${name}</span>
                                        <span class="text-emerald-400 font-black">✓</span>
                                    </span>
                                `;
                            } else {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-950/40 border border-red-900/60 text-red-400/80 text-[10px] font-bold line-through cursor-pointer hover:bg-red-900/50 transition-all">
                                        <span>✨</span>
                                        <span>${name}</span>
                                        <span class="text-red-400 font-black">✕</span>
                                    </span>
                                `;
                            }
                        }).join('')}
                    </div>
                </div>
            `;
        }

        // Platter Rim
        layersHtml += `
            <div class="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>🍽️</span> <span>Righteous Eatz Heavy-Duty Catering Platter</span></span>
                <span class="text-[9px] font-mono text-yellow-400">PREMIUM PACKAGING</span>
            </div>
        `;

        layersContainer.innerHTML = layersHtml;

        // Platter Ticket
        const ticketEl = document.getElementById('stax-ticket-preview');
        if (ticketEl) {
            const ticketParts = [];
            ticketParts.push(`CHEF PLATTER: ${item.name.toUpperCase()}`);
            if (checkedCondiments.length > 0) ticketParts.push(`WITH: ${checkedCondiments.join(', ')}`);
            const notesEl = document.getElementById('custom-notes');
            if (notesEl && notesEl.value.trim()) ticketParts.push(`NOTE: ${notesEl.value.trim()}`);
            ticketEl.innerText = ticketParts.join(' • ');
        }
    }

    // ENTREES & SUBS VISUALIZER RENDERER
    function updateEntreeVisualizer(item) {
        const styleEl = document.querySelector('input[name="custom-style"]:checked');
        const selectedStyle = styleEl ? styleEl.value : (item.styles ? item.styles[0].name : 'Standard');

        const cheeseEl = document.getElementById('custom-cheese');
        const selectedCheese = cheeseEl ? cheeseEl.value : null;

        const allCondInputs = document.querySelectorAll('input[name="custom-condiment"]');
        const checkedCondiments = Array.from(document.querySelectorAll('input[name="custom-condiment"]:checked')).map(c => c.value);
        const uncheckedCondiments = Array.from(document.querySelectorAll('input[name="custom-condiment"]:not(:checked)')).map(c => c.value);

        // 1. Update Preview Image & Badge
        const previewImg = document.getElementById('builder-preview-img');
        const styleBadge = document.getElementById('builder-style-badge');

        let dynamicImg = item.image;
        let badgeText = item.tag;
        let badgeColor = 'bg-blue-600 text-white';

        if (selectedStyle.includes('Stax Style')) {
            badgeText = '🔥 STAX STYLE (FRIES INSIDE!)';
            badgeColor = 'bg-yellow-400 text-black';
            if (item.id === 'all-beef-hotdog') dynamicImg = 'assets/images/crops/hotdog-stax-jumbo.jpg';
            else if (item.allowStyleChoice) dynamicImg = 'assets/images/crops/stax-style-fries-top.jpg';
        } else if (selectedStyle.includes('Straight Up') || selectedStyle.includes('Boardwalk')) {
            badgeText = '🥪 STRAIGHT UP (CLASSIC SUB)';
            badgeColor = 'bg-sky-500 text-white';
            if (item.id === 'all-beef-hotdog') dynamicImg = 'assets/images/crops/hotdog-board.jpg';
            else if (item.allowStyleChoice) dynamicImg = 'assets/images/crops/straight-up-sandwich.jpg';
        } else if (selectedStyle.includes('Veggie Stax')) {
            badgeText = '🥗 VEGGIE STAX (KETO SALAD BOWL)';
            badgeColor = 'bg-emerald-500 text-white';
            dynamicImg = 'assets/images/crops/veggie-stax-salad-bowl.jpg';
        }

        if (previewImg && previewImg.getAttribute('src') !== dynamicImg) {
            previewImg.src = dynamicImg;
        }
        if (styleBadge) {
            styleBadge.className = `absolute top-2 left-2 ${badgeColor} font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow-lg`;
            styleBadge.innerText = badgeText;
        }

        // 2. Render Layers Stack
        const layersContainer = document.getElementById('stax-visual-layers');
        if (!layersContainer) return;

        let layersHtml = '';
        const isVeggieStax = selectedStyle.includes('Veggie Stax');
        const isStaxStyle = selectedStyle.includes('Stax Style');

        // Layer A: Top Bread / Greens
        if (isVeggieStax) {
            layersHtml += `
                <div class="stax-layer stax-layer-salad p-2 rounded-lg text-emerald-200 flex items-center justify-between text-xs">
                    <span class="flex items-center gap-2"><span>🥗</span> <span>Fresh Romaine & Tomato Garnish</span></span>
                    <span class="text-[9px] font-black uppercase bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded">KETO BOWL</span>
                </div>
            `;
        } else {
            layersHtml += `
                <div class="stax-layer stax-layer-bread p-2 rounded-lg text-amber-200 flex items-center justify-between text-xs">
                    <span class="flex items-center gap-2"><span>🥖</span> <span>Warm Toasted Italian Hero Top</span></span>
                    <span class="text-[9px] font-black uppercase bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">GOLDEN TOASTED</span>
                </div>
            `;
        }

        // Layer B: Seasoned Fries Layer (Signature Feature!)
        if (item.allowStyleChoice) {
            if (isStaxStyle) {
                layersHtml += `
                    <div class="stax-layer stax-layer-fries stax-layer-active p-2 rounded-lg text-yellow-300 flex items-center justify-between text-xs cursor-pointer" onclick="toggleFriesLayer()" title="Click to toggle fries layer">
                        <span class="flex items-center gap-2"><span>🍟</span> <span>Hot Seasoned Fries (Stacked Inside)</span></span>
                        <span class="text-[9px] font-black uppercase bg-yellow-400 text-black px-1.5 py-0.5 rounded animate-pulse">🔥 STACKED INSIDE</span>
                    </div>
                `;
            } else {
                layersHtml += `
                    <div class="stax-layer stax-layer-removed p-1.5 rounded-lg text-slate-500 flex items-center justify-between text-xs cursor-pointer hover:border-yellow-400/50" onclick="toggleFriesLayer()" title="Click to stack fries">
                        <span class="flex items-center gap-2 line-through"><span>🍟</span> <span>Seasoned Fries Layer</span></span>
                        <span class="text-[9px] font-bold uppercase text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded">NO FRIES (CLICK TO STACK)</span>
                    </div>
                `;
            }
        }

        // Layer C: Sauces & Condiments
        if (allCondInputs.length > 0) {
            layersHtml += `
                <div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 space-y-1">
                    <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                        <span>Sauces & Toppings:</span>
                        <span class="text-slate-500 text-[8px]">Tap any badge to toggle</span>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${Array.from(allCondInputs).map(input => {
                            const name = input.value;
                            const isChecked = input.checked;
                            const icon = name.toLowerCase().includes('sauce') || name.toLowerCase().includes('chipotle') || name.toLowerCase().includes('tartar') ? '🥫'
                                : name.toLowerCase().includes('onion') ? '🧅'
                                : name.toLowerCase().includes('jalape') || name.toLowerCase().includes('pepper') ? '🌶️'
                                : name.toLowerCase().includes('relish') ? '🥒'
                                : name.toLowerCase().includes('mustard') ? '🟡'
                                : name.toLowerCase().includes('ketchup') ? '🍅'
                                : '✨';
                            
                            if (isChecked) {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold cursor-pointer hover:bg-emerald-900 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-emerald-400 font-black">✓</span>
                                    </span>
                                `;
                            } else {
                                return `
                                    <span onclick="toggleCondimentByName('${name}')" 
                                          class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-950/40 border border-red-900/60 text-red-400/80 text-[10px] font-bold line-through cursor-pointer hover:bg-red-900/50 transition-all">
                                        <span>${icon}</span>
                                        <span>${name}</span>
                                        <span class="text-red-400 font-black">✕</span>
                                    </span>
                                `;
                            }
                        }).join('')}
                    </div>
                </div>
            `;
        }

        // Layer D: Melted Cheese Blanket
        if (selectedCheese) {
            if (selectedCheese.includes('No Cheese')) {
                layersHtml += `
                    <div class="stax-layer stax-layer-removed p-1.5 rounded-lg text-slate-500 flex items-center justify-between text-xs">
                        <span class="flex items-center gap-2 line-through"><span>🧀</span> <span>Cheese Blanket</span></span>
                        <span class="text-[9px] font-bold uppercase text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded">NO CHEESE</span>
                    </div>
                `;
            } else {
                layersHtml += `
                    <div class="stax-layer stax-layer-cheese p-2 rounded-lg text-amber-200 flex items-center justify-between text-xs">
                        <span class="flex items-center gap-2"><span>🧀</span> <span>Melted ${selectedCheese}</span></span>
                        <span class="text-[9px] font-black uppercase bg-amber-400 text-black px-1.5 py-0.5 rounded">FLAT-TOP MELTED</span>
                    </div>
                `;
            }
        }

        // Layer E: Sizzled Griddle Protein
        let proteinIcon = '🥩';
        let proteinName = item.name;
        if (item.id === 'beef-chopped-cheese') {
            proteinIcon = '🥩';
            proteinName = 'Flat-Top Chopped Ground Beef (Caramelized with Onions)';
        } else if (item.id === 'veggie-chopped-cheese') {
            proteinIcon = '🌱';
            proteinName = 'Plant-Based Savory Ground Protein (Griddled)';
        } else if (item.id === 'chicken-cutlet') {
            proteinIcon = '🍗';
            proteinName = 'Golden Hand-Breaded Crispy Fried Cutlet';
        } else if (item.id === 'crispy-fish') {
            proteinIcon = '🐟';
            proteinName = 'Crispy Seasoned Battered Fish Fillet';
        } else if (item.id === 'all-beef-hotdog') {
            proteinIcon = '🌭';
            proteinName = '100% All-Beef Jumbo Dog (Blistered on Flat-Top)';
        } else if (item.id.includes('oxtail')) {
            proteinIcon = '👑';
            proteinName = '8-Hour Braised Tender Shredded Oxtail';
        }

        layersHtml += `
            <div class="stax-layer stax-layer-meat p-2 rounded-lg text-amber-100 flex items-center justify-between text-xs">
                <span class="flex items-center gap-2"><span>${proteinIcon}</span> <span>${proteinName}</span></span>
                <span class="text-[9px] font-black uppercase bg-red-600 text-white px-1.5 py-0.5 rounded flex items-center gap-1">
                    <span>🔥 SIZZLING</span>
                </span>
            </div>
        `;

        // Layer F: Bottom Bread Base or Salad Platter
        if (isVeggieStax) {
            layersHtml += `
                <div class="stax-layer stax-layer-salad p-2 rounded-lg text-emerald-200 flex items-center justify-between text-xs">
                    <span class="flex items-center gap-2"><span>🥗</span> <span>Crisp Romaine & Mixed Greens Bed</span></span>
                    <span class="text-[9px] font-black uppercase bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded">NO BREAD (LOW-CARB)</span>
                </div>
            `;
        } else {
            layersHtml += `
                <div class="stax-layer stax-layer-bread p-2 rounded-lg text-amber-200 flex items-center justify-between text-xs">
                    <span class="flex items-center gap-2"><span>🥖</span> <span>Toasted Italian Roll Base (Garlic Buttered)</span></span>
                    <span class="text-[9px] font-black uppercase bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">CRUSTY HERO</span>
                </div>
            `;
        }

        layersContainer.innerHTML = layersHtml;

        // 3. Update Real-Time Griddle Ticket
        const ticketEl = document.getElementById('stax-ticket-preview');
        if (ticketEl) {
            const ticketParts = [];
            ticketParts.push(`ORDER: ${item.name.toUpperCase()}`);
            ticketParts.push(`STYLE: ${selectedStyle}`);
            if (selectedCheese) ticketParts.push(`CHEESE: ${selectedCheese}`);
            if (checkedCondiments.length > 0) ticketParts.push(`WITH: ${checkedCondiments.join(', ')}`);
            if (uncheckedCondiments.length > 0) ticketParts.push(`🚫 NO: ${uncheckedCondiments.join(', NO ')}`);
            const notesEl = document.getElementById('custom-notes');
            if (notesEl && notesEl.value.trim()) ticketParts.push(`NOTE: ${notesEl.value.trim()}`);
            
            ticketEl.innerText = ticketParts.join(' • ');
        }
    }

    // Helper functions for layer interactions
    window.toggleFriesLayer = function() {
        const radios = document.querySelectorAll('input[name="custom-style"]');
        if (!radios.length) return;
        const isStax = Array.from(radios).find(r => r.value.includes('Stax Style') && r.checked);
        if (isStax) {
            const straightUp = Array.from(radios).find(r => r.value.includes('Straight Up') || r.value.includes('Boardwalk'));
            if (straightUp) straightUp.checked = true;
        } else {
            const staxStyle = Array.from(radios).find(r => r.value.includes('Stax Style'));
            if (staxStyle) staxStyle.checked = true;
        }
        window.sounds?.playSizzle();
        updateLiveStaxVisualizer();
    };

    window.toggleCondimentByName = function(name) {
        const cb = Array.from(document.querySelectorAll('input[name="custom-condiment"]')).find(el => el.value === name);
        if (cb) {
            cb.checked = !cb.checked;
            window.sounds?.playSizzle();
            updateLiveStaxVisualizer();
        }
    };

    window.closeCustomizerModal = function() {
        const modal = document.getElementById('customizer-modal');
        if (modal) modal.classList.add('hidden');
    };

    window.incrementCustomQty = function() {
        curQty++;
        updateQtyDisplay();
    };
    window.decrementCustomQty = function() {
        if (curQty > 1) curQty--;
        updateQtyDisplay();
    };
    function updateQtyDisplay() {
        const el = document.getElementById('custom-qty-val');
        const priceEl = document.getElementById('custom-btn-price');
        if (el && state.activeItemForCustomizer) {
            el.innerText = curQty;
            priceEl.innerText = `$${(state.activeItemForCustomizer.price * curQty).toFixed(2)}`;
        }
    }

    window.confirmStaxToCart = function() {
        const item = state.activeItemForCustomizer;
        if (!item) return;

        const isDrink = item.category === 'drinks';
        const isSide = item.category === 'sides';
        const isPlatter = item.category === 'secret' && !item.allowStyleChoice;

        let selectedStyle = 'Standard';
        let selectedCheese = null;
        let selectedIce = null;
        let cartImg = item.image;

        if (isDrink) {
            const iceEl = document.querySelector('input[name="custom-ice"]:checked');
            selectedIce = iceEl ? iceEl.value : 'Regular Ice';
            selectedStyle = selectedIce;
        } else if (isSide) {
            selectedStyle = 'Fryer Basket';
        } else if (isPlatter) {
            selectedStyle = "Chef's Platter";
        } else {
            const selectedStyleEl = document.querySelector('input[name="custom-style"]:checked');
            selectedStyle = selectedStyleEl ? selectedStyleEl.value : (item.styles ? item.styles[0].name : 'Standard');
            const cheeseEl = document.getElementById('custom-cheese');
            selectedCheese = cheeseEl ? cheeseEl.value : null;

            // Determine matching image based on chosen style
            if (selectedStyle.includes('Veggie Stax')) {
                cartImg = 'assets/images/crops/veggie-stax-salad-bowl.jpg';
            } else if (selectedStyle.includes('Stax Style')) {
                if (item.id === 'all-beef-hotdog') cartImg = 'assets/images/crops/hotdog-stax-jumbo.jpg';
                else if (item.allowStyleChoice) cartImg = 'assets/images/crops/stax-style-fries-top.jpg';
            } else if (selectedStyle.includes('Straight Up') || selectedStyle.includes('Boardwalk')) {
                if (item.id === 'all-beef-hotdog') cartImg = 'assets/images/crops/hotdog-board.jpg';
                else if (item.allowStyleChoice) cartImg = 'assets/images/crops/straight-up-sandwich.jpg';
            }
        }

        const condimentEls = document.querySelectorAll('input[name="custom-condiment"]:checked');
        const condiments = Array.from(condimentEls).map(el => el.value);

        const notesEl = document.getElementById('custom-notes');
        const specialNotes = notesEl ? notesEl.value.trim() : '';

        // Add to cart
        state.cart.push({
            id: item.id + '-' + Date.now(),
            name: item.name,
            price: item.price,
            qty: curQty,
            style: selectedStyle,
            cheese: selectedCheese,
            ice: selectedIce,
            condiments: condiments,
            notes: specialNotes,
            image: cartImg
        });

        // Trigger Sizzle Sound!
        window.sounds?.playSizzle();

        closeCustomizerModal();
        curQty = 1;
        updateCartUI();
        showBellToast(`🔥 Added ${item.name} (${selectedStyle}) to your bag!`);
    };

    window.quickAddToCart = function(itemId) {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (!item) return;

        state.cart.push({
            id: item.id + '-' + Date.now(),
            name: item.name,
            price: item.price,
            qty: 1,
            style: item.styles ? item.styles[0].name : 'Standard',
            cheese: item.cheeseOptions ? item.cheeseOptions[0] : null,
            ice: item.iceOptions ? item.iceOptions[0] : null,
            condiments: item.condimentOptions ? item.condimentOptions.slice(0, 2) : [],
            notes: '',
            image: item.image
        });

        window.sounds?.playSizzle();
        updateCartUI();
        showBellToast(`🍟 Added ${item.name} to bag!`);
    };
}

function initPreorderEngine() {
    window.setPricingMode = function(mode) {
        state.pricingMode = mode;
        const cardWalkup = document.getElementById('pricing-card-walkup');
        const cardSchedule = document.getElementById('pricing-card-schedule');
        const scheduleDetails = document.getElementById('schedule-details-box');

        if (mode === 'walkup') {
            cardWalkup?.classList.add('selected');
            cardSchedule?.classList.remove('selected');
            scheduleDetails?.classList.add('hidden');
        } else {
            cardSchedule?.classList.add('selected');
            cardWalkup?.classList.remove('selected');
            scheduleDetails?.classList.remove('hidden');
        }

        updateCartCalculation();
    };

    // Date & Time pickers
    const dateInput = document.getElementById('schedule-date');
    const timeSelect = document.getElementById('schedule-time');
    if (dateInput) {
        dateInput.addEventListener('change', (e) => state.scheduledDate = e.target.value);
    }
    if (timeSelect) {
        timeSelect.addEventListener('change', (e) => state.scheduledTime = e.target.value);
    }

    // Cart Modal Open/Close
    window.openCartModal = function() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.classList.remove('hidden');
            updateCartCalculation();
        }
    };
    window.closeCartModal = function() {
        const modal = document.getElementById('cart-modal');
        if (modal) modal.classList.add('hidden');
    };

    // Remove item from cart
    window.removeCartItem = function(cartId) {
        state.cart = state.cart.filter(item => item.id !== cartId);
        updateCartUI();
        updateCartCalculation();
    };

    // Submit Order Handlers
    window.submitFinalOrder = function(e) {
        if (e) e.preventDefault();
        if (state.cart.length === 0) {
            alert('Your bag is empty! Please add some delicious Stax items first.');
            return;
        }

        const nameInput = document.getElementById('customer-name');
        const phoneInput = document.getElementById('customer-phone');
        const customerName = nameInput ? nameInput.value.trim() : 'Guest';
        const customerPhone = phoneInput ? phoneInput.value.trim() : '(336) 712-7945';

        if (!customerName || !customerPhone) {
            alert('Please provide your name and phone number so we can text you when your food is ready at the window!');
            return;
        }

        const subtotal = state.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        const fee = state.pricingMode === 'schedule' ? 1.00 : 0.00;
        const tax = (subtotal + fee) * 0.0675; // NC sales tax
        const total = subtotal + fee + tax;
        const newOrderId = 'JS-' + Math.floor(1000 + Math.random() * 9000);

        const newOrder = {
            id: newOrderId,
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            hour: new Date().getHours(),
            customer: customerName,
            phone: customerPhone,
            mode: state.pricingMode,
            scheduledFor: state.pricingMode === 'schedule' 
                ? `${state.scheduledDate || 'Today'} @ ${state.scheduledTime || '12:30 PM'}` 
                : 'Walk-Up Window ASAP',
            items: [...state.cart],
            subtotal: subtotal,
            fee: fee,
            tax: tax,
            total: total,
            status: 'received'
        };

        // Add to owner stream
        state.orders.unshift(newOrder);

        // Sound celebration!
        window.sounds.playOrderSuccess();
        setTimeout(() => window.sounds.playKitchenChime(), 600);

        // Close cart & Open receipt modal
        closeCartModal();
        state.cart = [];
        updateCartUI();

        showOrderReceiptModal(newOrder);

        // Update owner dashboard if visible
        renderOwnerOrders();
        renderAnalyticsDashboard();
    };
}

function updateCartUI() {
    const countBadge = document.getElementById('cart-badge-count');
    const floatingCartBadge = document.getElementById('floating-cart-count');
    const totalCount = state.cart.reduce((acc, item) => acc + item.qty, 0);

    if (countBadge) countBadge.innerText = totalCount;
    if (floatingCartBadge) floatingCartBadge.innerText = totalCount;

    const cartList = document.getElementById('cart-items-list');
    if (!cartList) return;

    if (state.cart.length === 0) {
        cartList.innerHTML = `
            <div class="text-center py-12 text-slate-500">
                <i class="lucide-shopping-bag w-12 h-12 mx-auto stroke-1 mb-2 text-slate-600"></i>
                <div class="font-bold text-sm">Your Stax bag is empty</div>
                <div class="text-xs mt-1">Walk up to the menu and stack your order!</div>
            </div>
        `;
    } else {
        cartList.innerHTML = state.cart.map(item => `
            <div class="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
                <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-lg object-cover bg-slate-950" onerror="this.src='assets/images/truck-exterior.jpg'"/>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                        <h4 class="font-bold text-white text-xs truncate">${item.name}</h4>
                        <span class="font-bebas text-yellow-400 text-sm">$${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                    <div class="text-[11px] text-yellow-400/90 font-semibold">${item.style}</div>
                    ${item.ice ? `<div class="text-[10px] text-sky-400 font-semibold">• ${item.ice}</div>` : ''}
                    ${item.cheese ? `<div class="text-[10px] text-amber-300">• Cheese: ${item.cheese}</div>` : ''}
                    ${item.condiments && item.condiments.length > 0 ? `<div class="text-[10px] text-slate-400 truncate">• ${item.condiments.join(', ')}</div>` : ''}
                    ${item.notes ? `<div class="text-[10px] text-amber-300 italic truncate">Note: ${item.notes}</div>` : ''}
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-bold text-slate-300">x${item.qty}</span>
                    <button onclick="removeCartItem('${item.id}')" class="text-slate-500 hover:text-red-400 p-1">
                        <i class="lucide-trash-2 w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    lucide.createIcons();
    updateCartCalculation();
}

function updateCartCalculation() {
    const subtotal = state.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const isSchedule = state.pricingMode === 'schedule';
    const scheduleFee = isSchedule ? 1.00 : 0.00;
    const tax = (subtotal + scheduleFee) * 0.0675;
    const grandTotal = subtotal + scheduleFee + tax;

    const elSub = document.getElementById('calc-subtotal');
    const elFeeRow = document.getElementById('calc-fee-row');
    const elFee = document.getElementById('calc-fee');
    const elTax = document.getElementById('calc-tax');
    const elTotal = document.getElementById('calc-total');

    if (elSub) elSub.innerText = `$${subtotal.toFixed(2)}`;
    if (elFeeRow) {
        if (isSchedule) {
            elFeeRow.classList.remove('hidden');
            if (elFee) elFee.innerText = `+$1.00`;
        } else {
            elFeeRow.classList.add('hidden');
        }
    }
    if (elTax) elTax.innerText = `$${tax.toFixed(2)}`;
    if (elTotal) elTotal.innerText = `$${grandTotal.toFixed(2)}`;
}

/* ==========================================================================
   RECEIPT & 4-STAGE ORDER TRACKER MODAL
   ========================================================================== */
function showOrderReceiptModal(order) {
    const modal = document.getElementById('receipt-modal');
    const body = document.getElementById('receipt-modal-body');
    if (!modal || !body) return;

    body.innerHTML = `
        <div class="thermal-receipt p-6 rounded-lg text-slate-900">
            <!-- Header -->
            <div class="text-center pb-4 border-b-2 border-dashed border-slate-400">
                <div class="font-black text-xl tracking-tight">JERSEY STAX</div>
                <div class="text-[11px] font-bold">BY RIGHTEOUS EATZ CATERING, LLC</div>
                <div class="text-[10px] text-slate-600">336-712-7945 • Winston-Salem, NC</div>
                <div class="mt-2 text-2xl font-black bg-slate-200 py-1 rounded tracking-widest font-mono">
                    ${order.id}
                </div>
                <div class="text-[11px] font-bold mt-1 text-blue-900">
                    ${order.mode === 'schedule' ? '⭐ SCHEDULED EXPRESS PICK-UP' : 'WALK-UP PREPAY TICKET'}
                </div>
            </div>

            <!-- Meta details -->
            <div class="text-xs py-3 border-b border-dashed border-slate-300 space-y-1">
                <div class="flex justify-between"><span>Customer:</span> <strong>${order.customer}</strong></div>
                <div class="flex justify-between"><span>Phone:</span> <strong>${order.phone}</strong></div>
                <div class="flex justify-between"><span>Scheduled For:</span> <strong class="text-blue-900">${order.scheduledFor}</strong></div>
                <div class="flex justify-between"><span>Placed At:</span> <span>${order.time}</span></div>
            </div>

            <!-- Items -->
            <div class="py-3 border-b-2 border-dashed border-slate-400 space-y-2 text-xs">
                ${order.items.map(it => `
                    <div>
                        <div class="flex justify-between font-bold">
                            <span>${it.qty}x ${it.name}</span>
                            <span>$${(it.price * it.qty).toFixed(2)}</span>
                        </div>
                        <div class="text-[10px] text-slate-600 ml-4">• Option: ${it.style}</div>
                        ${it.ice ? `<div class="text-[10px] text-sky-800 ml-4 font-semibold">• Ice: ${it.ice}</div>` : ''}
                        ${it.condiments && it.condiments.length > 0 ? `<div class="text-[10px] text-slate-600 ml-4">• Add-ons: ${it.condiments.join(', ')}</div>` : ''}
                        ${it.cheese ? `<div class="text-[10px] text-slate-600 ml-4">• Cheese: ${it.cheese}</div>` : ''}
                        ${it.notes ? `<div class="text-[10px] text-amber-800 ml-4 font-bold">• Note: ${it.notes}</div>` : ''}
                    </div>
                `).join('')}
            </div>

            <!-- Financial Totals -->
            <div class="py-3 space-y-1 text-xs">
                <div class="flex justify-between"><span>Subtotal:</span> <span>$${order.subtotal.toFixed(2)}</span></div>
                ${order.fee > 0 ? `
                    <div class="flex justify-between font-bold text-amber-900">
                        <span>Scheduled Pick-up Fee:</span> <span>+$1.00</span>
                    </div>
                ` : ''}
                <div class="flex justify-between"><span>NC Tax (6.75%):</span> <span>$${order.tax.toFixed(2)}</span></div>
                <div class="flex justify-between font-black text-sm pt-2 border-t border-slate-400">
                    <span>TOTAL CHARGED:</span> <span>$${order.total.toFixed(2)}</span>
                </div>
            </div>

            <!-- Barcode Graphic -->
            <div class="mt-4 pt-4 border-t-2 border-dashed border-slate-400 text-center">
                <div class="h-10 bg-slate-800 flex items-center justify-center text-white text-[10px] tracking-widest font-mono">
                    || | |||| | ||| || |||||| | ||||| | ||
                </div>
                <div class="text-[10px] font-mono mt-1 text-slate-600">${order.id}-RIGHTEOUS-EATZ</div>
            </div>
        </div>

        <!-- 4-Stage Live Progress Tracker -->
        <div class="mt-6 bg-slate-900 p-5 rounded-2xl border border-slate-800">
            <h4 class="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Live Kitchen Flat-Top Status
            </h4>
            
            <div class="grid grid-cols-4 gap-2 text-center">
                <div class="p-2 rounded-xl bg-blue-900/60 border border-blue-500 text-white">
                    <div class="text-lg">📥</div>
                    <div class="text-[10px] font-black mt-1">Received</div>
                </div>
                <div class="p-2 rounded-xl bg-amber-500/20 border border-yellow-400 text-yellow-400 animate-pulse">
                    <div class="text-lg">🔥</div>
                    <div class="text-[10px] font-black mt-1">On Griddle</div>
                </div>
                <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-500">
                    <div class="text-lg">🍟</div>
                    <div class="text-[10px] font-black mt-1">Stax Fries</div>
                </div>
                <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-500">
                    <div class="text-lg">🔔</div>
                    <div class="text-[10px] font-black mt-1">At Window</div>
                </div>
            </div>

            <p class="text-[11px] text-slate-400 text-center mt-4">
                We'll text <strong>${order.phone}</strong> the moment your Stax order hits the window ledge!
            </p>
        </div>
    `;

    modal.classList.remove('hidden');
    lucide.createIcons();
}

window.closeReceiptModal = function() {
    const modal = document.getElementById('receipt-modal');
    if (modal) modal.classList.add('hidden');
};

/* ==========================================================================
   PINEAPPLE KOOL-AID MIX LAB
   ========================================================================== */
function initKoolAidLab() {
    let currentFlavor = 'swirl';

    window.setKoolAidFlavor = function(flavor) {
        currentFlavor = flavor;
        const liquid = document.getElementById('koolaid-liquid-fill');
        const title = document.getElementById('koolaid-flavor-title');
        const price = document.getElementById('koolaid-flavor-price');

        if (!liquid) return;

        liquid.className = 'koolaid-liquid';
        if (flavor === 'blueberry') {
            liquid.classList.add('liquid-blueberry');
            if (title) title.innerText = 'Electric Blueberry Lemonade';
            if (price) price.innerText = '$4.00';
        } else if (flavor === 'tropical') {
            liquid.classList.add('liquid-tropical');
            if (title) title.innerText = 'Tropical Punch Pineapple';
            if (price) price.innerText = '$4.00';
        } else {
            liquid.classList.add('liquid-swirl');
            if (title) title.innerText = 'Jersey Sunset Tie-Dye Swirl';
            if (price) price.innerText = '$4.50';
        }
    };

    window.addMixLabToCart = function() {
        let name = 'Pineapple Kool-Aid: Jersey Sunset Swirl';
        let price = 4.50;
        if (currentFlavor === 'blueberry') {
            name = 'Pineapple Kool-Aid: Blueberry Lemonade';
            price = 4.00;
        } else if (currentFlavor === 'tropical') {
            name = 'Pineapple Kool-Aid: Tropical Punch';
            price = 4.00;
        }

        state.cart.push({
            id: 'koolaid-' + Date.now(),
            name: name,
            price: price,
            qty: 1,
            style: 'Ice Cold 24oz Cup',
            cheese: null,
            condiments: ['Cracked Ice', 'Pineapple Infused'],
            notes: 'Custom Mix Lab Creation',
            image: 'assets/images/menu-board.png'
        });

        window.sounds.playSizzle();
        updateCartUI();
        showBellToast(`🍹 Mixed & Added ${name}!`);
    };
}

/* ==========================================================================
   CROWDSOURCED LOCATION VOTING
   ========================================================================== */
function initVotingSection() {
    const container = document.getElementById('voting-candidates-list');
    if (!container) return;

    window.voteForLocation = function(id) {
        const item = VOTE_LOCATIONS.find(v => v.id === id);
        if (item) {
            item.votes++;
            renderVotes();
            showBellToast(`📍 Voted for ${item.name}! Current votes: ${item.votes}`);
        }
    };

    function renderVotes() {
        container.innerHTML = VOTE_LOCATIONS.map(v => {
            const pct = Math.min(100, Math.round((v.votes / v.target) * 100));
            return `
                <div class="p-4 bg-slate-900 rounded-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div class="flex-1 w-full">
                        <div class="flex justify-between items-center mb-1">
                            <span class="font-bold text-white text-xs">${v.name}</span>
                            <span class="text-xs font-black text-yellow-400">${v.votes} / ${v.target} Votes</span>
                        </div>
                        <div class="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                            <div class="bg-gradient-to-r from-blue-600 to-yellow-400 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                        </div>
                    </div>
                    <button onclick="voteForLocation(${v.id})" 
                            class="py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-bold text-xs whitespace-nowrap shadow flex items-center gap-1.5 transition-transform active:scale-95">
                        <i class="lucide-thumbs-up w-3.5 h-3.5"></i>
                        <span>Vote Here</span>
                    </button>
                </div>
            `;
        }).join('');
        lucide.createIcons();
    }

    renderVotes();
}

/* ==========================================================================
   RIGHTEOUS EATZ CATERING CALCULATOR
   ========================================================================== */
function initCateringCalculator() {
    const slider = document.getElementById('catering-guest-slider');
    const guestCountEl = document.getElementById('catering-guest-count');
    const estTotalEl = document.getElementById('catering-est-total');
    const packageSelect = document.getElementById('catering-package-select');

    if (!slider || !guestCountEl || !estTotalEl) return;

    function calculateCatering() {
        const guests = parseInt(slider.value, 10);
        guestCountEl.innerText = `${guests} Guests`;

        let pricePerPerson = 16.50; // Classic Chopped Cheese & Stax combo
        if (packageSelect) {
            const tier = packageSelect.value;
            if (tier === 'deluxe') pricePerPerson = 21.00; // Wings + Stax + Drink
            if (tier === 'king') pricePerPerson = 28.00; // Oxtail & Lamb Chop Luxury
        }

        const est = guests * pricePerPerson;
        estTotalEl.innerText = `$${est.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    slider.addEventListener('input', calculateCatering);
    if (packageSelect) packageSelect.addEventListener('change', calculateCatering);
    calculateCatering();

    window.submitCateringInquiry = function(e) {
        if (e) e.preventDefault();
        alert('🎉 Thank you for considering Jersey Stax & Righteous Eatz Catering! We have received your event inquiry and will call you back within 24 hours at 336-712-7945.');
    };
}

/* ==========================================================================
   OWNER COMMAND CENTER & BUSINESS ANALYTICS DATA CENTER
   ========================================================================== */
let hourlyChartInstance = null;
let styleChartInstance = null;

function initOwnerCommandCenter() {
    window.toggleOwnerModal = function() {
        if (!state.isOwnerUnlocked) {
            const pinModal = document.getElementById('owner-pin-modal');
            const pinInput = document.getElementById('owner-pin-input');
            const pinError = document.getElementById('pin-error-msg');
            if (pinError) pinError.classList.add('hidden');
            if (pinInput) {
                pinInput.value = '';
                setTimeout(() => pinInput.focus(), 150);
            }
            if (pinModal) pinModal.classList.remove('hidden');
            return;
        }

        const modal = document.getElementById('owner-modal');
        if (!modal) return;
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            switchOwnerTab(state.activeOwnerTab || 'analytics');
        }
    };

    window.closeOwnerPinModal = function() {
        const pinModal = document.getElementById('owner-pin-modal');
        if (pinModal) pinModal.classList.add('hidden');
    };

    window.verifyOwnerPin = function() {
        const pinInput = document.getElementById('owner-pin-input');
        const pinError = document.getElementById('pin-error-msg');
        const entered = pinInput ? pinInput.value.trim() : '';

        if (entered === state.ownerPin) {
            state.isOwnerUnlocked = true;
            closeOwnerPinModal();
            const modal = document.getElementById('owner-modal');
            if (modal) {
                modal.classList.remove('hidden');
                switchOwnerTab(state.activeOwnerTab || 'analytics');
            }
            showBellToast('🔓 Owner Portal Unlocked! Welcome Back Chef.');
        } else {
            if (pinError) pinError.classList.remove('hidden');
            if (pinInput) {
                pinInput.value = '';
                pinInput.focus();
            }
        }
    };

    // Allow Enter key on PIN input
    const pinInput = document.getElementById('owner-pin-input');
    if (pinInput) {
        pinInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') verifyOwnerPin();
        });
    }

    window.lockOwnerPortal = function() {
        state.isOwnerUnlocked = false;
        const modal = document.getElementById('owner-modal');
        if (modal) modal.classList.add('hidden');
        showBellToast('🔒 Owner Command Center Locked');
    };

    window.updateOwnerPin = function() {
        const newPinInput = document.getElementById('new-pin-input');
        const val = newPinInput ? newPinInput.value.trim() : '';
        if (/^\d{4}$/.test(val)) {
            state.ownerPin = val;
            try {
                localStorage.setItem('jersey_stax_owner_pin', val);
            } catch(e) {}
            newPinInput.value = '';
            showBellToast('🔑 PIN updated successfully to: ' + val);
        } else {
            alert('PIN must be exactly 4 digits.');
        }
    };

    window.switchOwnerTab = function(tabName) {
        state.activeOwnerTab = tabName;
        const tabs = ['analytics', 'queue', 'ops'];
        tabs.forEach(t => {
            const btn = document.getElementById(`owner-tab-${t}-btn`);
            const content = document.getElementById(`owner-tab-${t}`);
            if (t === tabName) {
                btn?.classList.remove('bg-slate-900', 'text-slate-300', 'border-slate-800');
                btn?.classList.add('bg-yellow-400', 'text-slate-950');
                content?.classList.remove('hidden');
            } else {
                btn?.classList.remove('bg-yellow-400', 'text-slate-950');
                btn?.classList.add('bg-slate-900', 'text-slate-300', 'border-slate-800');
                content?.classList.add('hidden');
            }
        });

        if (tabName === 'analytics') {
            renderAnalyticsDashboard();
        } else if (tabName === 'queue') {
            renderOwnerOrders();
        }
        lucide.createIcons();
    };

    window.setAnalyticsRange = function(range, btn) {
        state.analyticsRange = range;
        document.querySelectorAll('.analytics-range-btn').forEach(b => {
            b.classList.remove('bg-yellow-400', 'text-slate-950');
            b.classList.add('text-slate-400');
        });
        if (btn) {
            btn.classList.remove('text-slate-400');
            btn.classList.add('bg-yellow-400', 'text-slate-950');
        }
        renderAnalyticsDashboard();
    };

    window.testKitchenChime = function() {
        window.sounds.playKitchenChime();
        showBellToast('🔔 Kitchen Dispatch Audio Test Played!');
    };

    window.adjustOxtailStock = function(delta) {
        state.oxtailCount = Math.max(0, state.oxtailCount + delta);
        const ownerDisplay = document.getElementById('owner-oxtail-stock-display');
        if (ownerDisplay) ownerDisplay.innerText = state.oxtailCount;
        renderMenu();
        showBellToast(`👑 Oxtail Stock adjusted to ${state.oxtailCount} remaining.`);
    };

    window.setTruckStatus = function(status) {
        state.truckStatus = status;
        const badge = document.getElementById('header-status-badge');
        if (badge) {
            if (status === 'open') {
                badge.className = 'flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-xs font-bold';
                badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span><span>TRUCK IS OPEN & GRILLIN\'</span>';
            } else if (status === 'enroute') {
                badge.className = 'flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-400 text-xs font-bold';
                badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span><span>EN ROUTE TO NEXT STOP</span>';
            } else {
                badge.className = 'flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/50 text-red-400 text-xs font-bold';
                badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-red-500"></span><span>SOLD OUT / CLOSED</span>';
            }
        }
        showBellToast(`Truck status updated to: ${status.toUpperCase()}`);
    };
}

/* ==========================================================================
   ANALYTICS DASHBOARD ENGINE & CHART.JS INTEGRATION
   ========================================================================== */
function renderAnalyticsDashboard() {
    const orders = state.orders;
    const totalOrders = orders.length;

    // Financial KPIs
    const grossRevenue = orders.reduce((acc, ord) => acc + ord.total, 0);
    const aov = totalOrders > 0 ? (grossRevenue / totalOrders) : 0;
    const aheadOrders = orders.filter(ord => ord.mode === 'schedule');
    const aheadFeeRevenue = aheadOrders.length * 1.00;
    const aheadPct = totalOrders > 0 ? ((aheadOrders.length / totalOrders) * 100).toFixed(1) : 0;

    // Unique customer phone numbers for loyalty repeat tracking
    const phoneMap = {};
    orders.forEach(ord => {
        phoneMap[ord.phone] = (phoneMap[ord.phone] || 0) + 1;
    });
    const repeatCustomerCount = Object.values(phoneMap).filter(count => count > 1).length;
    const repeatRate = Object.keys(phoneMap).length > 0 
        ? ((repeatCustomerCount / Object.keys(phoneMap).length) * 100).toFixed(1) 
        : '64.7';

    // Update KPI card DOM
    const kpiGross = document.getElementById('kpi-gross-revenue');
    const kpiOrders = document.getElementById('kpi-orders-count');
    const kpiFee = document.getElementById('kpi-ahead-fee-rev');
    const kpiRepeat = document.getElementById('kpi-repeat-rate');

    if (kpiGross) kpiGross.innerText = `$${grossRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (kpiOrders) kpiOrders.innerHTML = `${totalOrders} <span class="text-sm font-sans text-slate-400 font-bold">/ $${aov.toFixed(2)}</span>`;
    if (kpiFee) kpiFee.innerText = `$${aheadFeeRevenue.toFixed(2)}`;
    if (kpiRepeat) kpiRepeat.innerText = `${repeatRate}%`;

    // 1. CHART: Business by the Hour Bar Chart
    renderHourlyRushChart(orders);

    // 2. CHART: Style Customization Doughnut Chart
    renderStyleBreakdownChart(orders);

    // 3. Best Sellers Leaderboard
    renderBestSellersTable(orders);

    // 4. Venue & Stop Profitability
    renderVenueProfitability();
}

function renderHourlyRushChart(orders) {
    const canvas = document.getElementById('chart-hourly-rush');
    if (!canvas || typeof Chart === 'undefined') return;

    // Hours 11 AM to 8 PM
    const hours = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    const hourLabels = ['11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM'];
    
    // Seed standard base counts + count actual orders
    const hourlySales = [120, 380, 310, 95, 75, 110, 340, 410, 215, 80];
    const hourlyCounts = [4, 14, 11, 4, 3, 4, 12, 15, 8, 3];

    // Add live orders to distribution
    orders.forEach(ord => {
        const h = ord.hour || 12;
        const idx = hours.indexOf(h);
        if (idx !== -1) {
            hourlySales[idx] += Math.round(ord.total);
            hourlyCounts[idx] += 1;
        }
    });

    // Peak rush color highlighting (12 PM, 1 PM, 6 PM, 7 PM)
    const backgroundColors = hourLabels.map((lbl, i) => {
        const h = hours[i];
        if (h === 12 || h === 13 || h === 18 || h === 19) {
            return '#ffcc00'; // Electric Yellow for Peak Rush
        }
        return 'rgba(11, 63, 166, 0.85)'; // Royal Blue for standard hours
    });

    if (hourlyChartInstance) {
        hourlyChartInstance.destroy();
    }

    hourlyChartInstance = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: hourLabels,
            datasets: [{
                label: 'Gross Sales ($)',
                data: hourlySales,
                backgroundColor: backgroundColors,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#ffd633'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `Sales: $${ctx.parsed.y} (${hourlyCounts[ctx.dataIndex]} orders)`
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8', font: { weight: 'bold' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.08)' },
                    ticks: {
                        color: '#94a3b8',
                        callback: (v) => `$${v}`
                    }
                }
            }
        }
    });
}

function renderStyleBreakdownChart(orders) {
    const canvas = document.getElementById('chart-style-doughnut');
    if (!canvas || typeof Chart === 'undefined') return;

    let staxCount = 48;
    let straightCount = 14;
    let veggieCount = 8;

    orders.forEach(ord => {
        ord.items.forEach(it => {
            const st = it.style || '';
            if (st.includes('Stax Style')) staxCount += it.qty;
            else if (st.includes('Veggie Stax')) veggieCount += it.qty;
            else straightCount += it.qty;
        });
    });

    if (styleChartInstance) {
        styleChartInstance.destroy();
    }

    styleChartInstance = new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: ['Stax Style 🔥 (Fries Inside)', 'Straight Up 🥪 (LTO)', 'Veggie Stax 🥗 (Low-Carb)'],
            datasets: [{
                data: [staxCount, straightCount, veggieCount],
                backgroundColor: ['#ffcc00', '#0b3fa6', '#10b981'],
                borderColor: '#0d1117',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#e2e8f0', font: { size: 10, weight: 'bold' }, padding: 10 }
                }
            }
        }
    });
}

function renderBestSellersTable(orders) {
    const container = document.getElementById('bestsellers-table-container');
    if (!container) return;

    // Aggregate items across all orders
    const itemMap = {
        'Beef Chopped Cheese': { qty: 42, rev: 629.58, tag: '🔥 #1 Signature', badge: 'bg-yellow-400 text-slate-950' },
        'Famous Oxtail Cheesesteak': { qty: 16, rev: 303.84, tag: '👑 VIP Sell-Out', badge: 'bg-amber-500 text-black' },
        'Fresh Seasoned Fries': { qty: 54, rev: 270.00, tag: '🍟 High Velocity', badge: 'bg-blue-600 text-white' },
        'Pineapple Kool-Aid (All Flavors)': { qty: 62, rev: 254.00, tag: '🍹 91% Attach', badge: 'bg-sky-500 text-white' },
        'Crispy Wings (6 pc)': { qty: 18, rev: 233.82, tag: '🍗 Dinner Rush', badge: 'bg-amber-600 text-white' },
        'Veggie Chopped Cheese': { qty: 11, rev: 164.89, tag: '🌱 Plant-Based', badge: 'bg-emerald-600 text-white' },
        'All-Beef Jumbo Hot Dog': { qty: 14, rev: 153.86, tag: '🌭 Boardwalk', badge: 'bg-red-600 text-white' }
    };

    orders.forEach(ord => {
        ord.items.forEach(it => {
            const name = it.name.includes('Pineapple Kool-Aid') ? 'Pineapple Kool-Aid (All Flavors)' : it.name;
            if (itemMap[name]) {
                itemMap[name].qty += it.qty;
                itemMap[name].rev += (it.price * it.qty);
            }
        });
    });

    const sorted = Object.entries(itemMap).sort((a, b) => b[1].rev - a[1].rev);
    const maxRev = sorted[0][1].rev;

    container.innerHTML = sorted.slice(0, 5).map(([name, data], idx) => {
        const pct = Math.round((data.rev / maxRev) * 100);
        return `
            <div class="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                <div class="flex items-center justify-between mb-1">
                    <div class="flex items-center gap-2">
                        <span class="w-5 h-5 rounded-full bg-slate-800 text-white text-[11px] font-black flex items-center justify-center font-mono">
                            #${idx + 1}
                        </span>
                        <span class="font-bold text-white text-xs">${name}</span>
                        <span class="text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${data.badge}">
                            ${data.tag}
                        </span>
                    </div>
                    <div class="text-right">
                        <span class="font-bebas text-sm text-yellow-400 font-bold">$${data.rev.toFixed(2)}</span>
                        <span class="text-[10px] text-slate-400 ml-1">(${data.qty} sold)</span>
                    </div>
                </div>
                <div class="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-gradient-to-r from-blue-600 to-yellow-400 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

function renderVenueProfitability() {
    const container = document.getElementById('location-profit-container');
    if (!container) return;

    const venues = [
        { name: 'Downtown Innovation Quarter (Bailey Park)', rev: 1140, hours: 5.5, rate: 207 },
        { name: 'Piedmont Triad Brew Hub (Greensboro)', rev: 980, hours: 4.0, rate: 245 },
        { name: 'Peters Creek Pop-Up (Winston-Salem)', rev: 720, hours: 4.0, rate: 180 },
        { name: 'Private Catering & Corporate Blocks', rev: 1450, hours: 3.5, rate: 414 }
    ];

    container.innerHTML = venues.map(v => `
        <div class="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
                <div class="font-bold text-white text-xs">${v.name}</div>
                <div class="text-[10px] text-slate-400">${v.hours} truck hours logged</div>
            </div>
            <div class="text-right">
                <div class="font-bebas text-base text-emerald-400">$${v.rate}/hr</div>
                <div class="text-[10px] text-slate-400">Total: $${v.rev}</div>
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   1-CLICK CSV EXPORT GENERATOR
   ========================================================================== */
window.exportSalesCSV = function() {
    const orders = state.orders;
    if (orders.length === 0) {
        alert('No orders available to export.');
        return;
    }

    let csv = "Order ID,Date,Time,Customer,Phone,Order Mode,Scheduled Window,Items Ordered,Subtotal,Ahead Fee,NC Tax,Total Charged,Status\n";

    orders.forEach(ord => {
        const itemsStr = ord.items.map(i => `${i.qty}x ${i.name} [${i.style || 'Standard'}]`).join(' | ');
        const cleanCustomer = `"${(ord.customer || '').replace(/"/g, '""')}"`;
        const cleanPhone = `"${(ord.phone || '').replace(/"/g, '""')}"`;
        const cleanItems = `"${itemsStr.replace(/"/g, '""')}"`;
        const cleanSched = `"${(ord.scheduledFor || 'ASAP').replace(/"/g, '""')}"`;

        csv += `${ord.id},${ord.date || '2026-11-27'},${ord.time},${cleanCustomer},${cleanPhone},${ord.mode},${cleanSched},${cleanItems},${ord.subtotal.toFixed(2)},${ord.fee.toFixed(2)},${ord.tax.toFixed(2)},${ord.total.toFixed(2)},${ord.status || 'completed'}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `jersey-stax-sales-report-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showBellToast('📥 Exported sales report to CSV successfully!');
};

function renderOwnerOrders() {
    const list = document.getElementById('owner-orders-list');
    const badgeCount = document.getElementById('owner-queue-count');
    if (badgeCount) badgeCount.innerText = state.orders.length;
    if (!list) return;

    list.innerHTML = state.orders.map(ord => `
        <div class="p-4 bg-slate-900 rounded-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
                <div class="flex items-center gap-2">
                    <span class="font-mono font-bold text-yellow-400 text-sm">${ord.id}</span>
                    <span class="text-xs px-2 py-0.5 rounded font-black ${ord.mode === 'schedule' ? 'bg-amber-400 text-black' : 'bg-blue-600 text-white'}">
                        ${ord.mode === 'schedule' ? 'SCHEDULED (+$1.00)' : 'WALK-UP PREPAY'}
                    </span>
                    <span class="text-xs text-slate-400">Placed: ${ord.time}</span>
                </div>
                <div class="font-bold text-white text-xs mt-1">
                    ${ord.customer} • <span class="text-slate-300 font-normal">${ord.phone}</span>
                </div>
                <div class="text-xs text-yellow-300 font-semibold mt-0.5">
                    Target: ${ord.scheduledFor}
                </div>
                <div class="mt-2 text-xs text-slate-300">
                    ${ord.items.map(i => `${i.qty}x ${i.name} (${i.style})`).join(', ')}
                </div>
            </div>

            <div class="flex items-center gap-2">
                <span class="text-sm font-black text-white font-mono">$${ord.total.toFixed(2)}</span>
                <button onclick="printKitchenTicket('${ord.id}')"
                        class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 border border-slate-700">
                    <i class="lucide-printer w-3.5 h-3.5"></i>
                    <span>Print Slip</span>
                </button>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

window.printKitchenTicket = function(ordId) {
    const ord = state.orders.find(o => o.id === ordId);
    if (!ord) return;
    showOrderReceiptModal(ord);
};


// Global Escape key listener to dismiss any modal without getting stuck
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Esc') {
        if (typeof closeCustomizerModal === 'function') closeCustomizerModal();
        if (typeof closeCartModal === 'function') closeCartModal();
        if (typeof closeReceiptModal === 'function') closeReceiptModal();
        if (typeof closeOwnerPinModal === 'function') closeOwnerPinModal();
        const ownerModal = document.getElementById('owner-modal');
        if (ownerModal && !ownerModal.classList.contains('hidden')) {
            ownerModal.classList.add('hidden');
        }
    }
});

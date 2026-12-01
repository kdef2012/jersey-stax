/**
 * Jersey Stax Official Menu & Product Catalog
 * Authentic data from truck menus, chalkboard specials, and food photo references.
 */

const MENU_DATA = [
    {
        id: "beef-chopped-cheese",
        name: "Beef Chopped Cheese",
        price: 14.99,
        category: "entrees",
        tag: "The Classic! ⭐",
        badgeColor: "bg-amber-400 text-black",
        description: "Crispy chopped beef, grilled onions, melted American cheese, signature Burger Blast Sauce, crisp lettuce & ripe tomato on a toasted hero roll.",
        image: "assets/images/beef-chopped-cheese.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "Our signature style with hot seasoned fries STACKED ON TOP inside the hero!", priceMod: 0, default: true },
            { name: "Straight Up 🥪", desc: "Served classic with crisp lettuce, tomato, diced onion & secret sauce (add side fries)", priceMod: 0 },
            { name: "Veggie Stax 🥗", desc: "LOW-CARB keto option served over a bed of fresh greens instead of bread", priceMod: 0 }
        ],
        cheeseOptions: ["American Cheese (Classic)", "Provolone", "Cheddar", "Pepper Jack", "Extra Cheese (+$1.00)"],
        condimentOptions: ["Signature Burger Blast Sauce", "Grilled Onions", "Creamy Mayo", "Ketchup", "Hot Sauce", "Jalapeños (+$0.75)"]
    },
    {
        id: "veggie-chopped-cheese",
        name: "Veggie Chopped Cheese",
        price: 14.99,
        category: "entrees",
        tag: "Plant-Based 🌱",
        badgeColor: "bg-emerald-500 text-white",
        description: "Delicious plant-based savory protein chopped fresh on the griddle with melted cheese, caramelized sweet onions, crisp greens, and Burger Blast Sauce.",
        image: "assets/images/crops/veggie-chopped-board.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "Signature style with hot seasoned fries STACKED ON TOP inside the hero!", priceMod: 0, default: true },
            { name: "Straight Up 🥪", desc: "Classic toasted hero with fresh lettuce, tomato & onion", priceMod: 0 },
            { name: "Veggie Stax 🥗", desc: "Served over fresh vegetables instead of bread", priceMod: 0 }
        ],
        cheeseOptions: ["American Cheese", "Provolone", "Dairy-Free Plant Cheese", "Pepper Jack"],
        condimentOptions: ["Signature Burger Blast Sauce", "Grilled Onions", "Creamy Mayo", "Ketchup", "Hot Sauce"]
    },
    {
        id: "chicken-cutlet",
        name: "Crispy Chicken Cutlet Sub",
        price: 11.99,
        category: "entrees",
        tag: "Golden & Crispy 🍗",
        badgeColor: "bg-yellow-400 text-black",
        description: "Golden fried, hand-breaded chicken cutlet stacked high with melted American cheese, Fire Kick Chipotle Sauce, crisp shredded lettuce, ripe tomato, and sweet onion on a warm Italian roll.",
        image: "assets/images/crops/chicken-cutlet-board.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "Hot seasoned fries STACKED INSIDE the sub!", priceMod: 0, default: true },
            { name: "Straight Up 🥪", desc: "Classic lettuce, tomato, onion & Fire Kick Chipotle", priceMod: 0 },
            { name: "Veggie Stax 🥗", desc: "Low-carb bowl over fresh chopped greens", priceMod: 0 }
        ],
        cheeseOptions: ["American Cheese (Included)", "Provolone (+$1.00)", "No Cheese"],
        condimentOptions: ["Fire Kick Chipotle Sauce", "Creamy Mayo", "Honey Mustard", "Hot Pepper Relish"]
    },
    {
        id: "crispy-fish",
        name: "Crispy Golden Fish Sub",
        price: 12.99,
        category: "entrees",
        tag: "Seafood Stax 🐟",
        badgeColor: "bg-sky-500 text-white",
        description: "Lightly battered, seasoned crispy fried fish fillet with melted American cheese, Zesty Messy Tartar Sauce, shredded iceberg lettuce, sliced tomatoes, and diced red onion.",
        image: "assets/images/crops/crispy-fish-board.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "With seasoned fries stacked on top!", priceMod: 0, default: true },
            { name: "Straight Up 🥪", desc: "Classic with lettuce, tomato, onion & tartar", priceMod: 0 },
            { name: "Veggie Stax 🥗", desc: "Low-carb salad platter", priceMod: 0 }
        ],
        cheeseOptions: ["American Cheese (Included)", "Provolone (+$1.00)", "No Cheese"],
        condimentOptions: ["Zesty Messy Tartar Sauce", "Hot Sauce", "Lemon Juice Squeeze"]
    },
    {
        id: "all-beef-hotdog",
        name: "All-Beef Jumbo Hot Dog",
        price: 10.99,
        category: "entrees",
        tag: "Jersey Boardwalk 🌭",
        badgeColor: "bg-red-500 text-white",
        description: "100% all-beef quarter-pound jumbo hot dog grilled to perfection, loaded Jersey Style with grilled onions, sweet relish, ketchup, mustard, and seasoned fries stacked on top.",
        image: "assets/images/crops/hotdog-stax-jumbo.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "Loaded with melted cheese & seasoned fries stacked on top!", priceMod: 0, default: true },
            { name: "Boardwalk Straight Up", desc: "Traditional mustard, ketchup, relish & grilled onions", priceMod: 0 }
        ],
        cheeseOptions: ["Melted Cheddar Cheese Sauce", "Shredded Cheddar", "No Cheese"],
        condimentOptions: ["Spicy Brown Mustard", "Yellow Mustard", "Ketchup", "Grilled Onions", "Sweet Relish"]
    },
    {
        id: "famous-oxtail-cheesesteak",
        name: "Famous Oxtail Cheesesteak",
        price: 18.99,
        category: "secret",
        tag: "🔥 SECRET MENU DROP",
        badgeColor: "bg-amber-500 text-black font-extrabold animate-pulse",
        description: "WHEN AVAILABLE! Slow-braised tender Jamaican oxtail meat simmered for 8 hours, pulled from the bone, chopped on the griddle with melted provolone & American cheese, grilled onions, house oxtail jus, and STACKED with hot fries.",
        image: "assets/images/oxtail-cheesesteak-stax.jpg",
        allowStyleChoice: true,
        styles: [
            { name: "Stax Style 🔥", desc: "Loaded with seasoned fries stacked directly inside with oxtail gravy", priceMod: 0, default: true },
            { name: "Straight Up Sub", desc: "Served on toasted hero with oxtail jus & cheese", priceMod: 0 }
        ],
        limitedStock: 6,
        cheeseOptions: ["Provolone & American Mix (Recommended)", "Extra Provolone (+$1.50)"],
        condimentOptions: ["Rich Oxtail Gravy Drizzle", "Jersey Secret Sauce", "Grilled Peppers & Onions"]
    },
    {
        id: "oxtail-rasta-pasta",
        name: "Righteous Oxtail Rasta Pasta",
        price: 22.99,
        category: "secret",
        tag: "Catering Luxury 🍝",
        badgeColor: "bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 text-black",
        description: "Creamy Caribbean jerk Alfredo penne pasta with sweet bell peppers, fresh scallions, toasted buttery garlic bread, topped with an entire portion of tender braised oxtails.",
        image: "assets/images/oxtail-rasta-pasta-plate.jpg",
        allowStyleChoice: false,
        limitedStock: 4,
        condimentOptions: ["Extra Jerk Heat", "Extra Garlic Toast (+$1.50)", "Grated Parmesan"]
    },
    {
        id: "braised-lamb-chops",
        name: "Flame-Kissed Lamb Chops Platter",
        price: 24.99,
        category: "secret",
        tag: "Gourmet Cut 🥩",
        badgeColor: "bg-rose-700 text-white",
        description: "Herb and garlic marinated grilled lamb chops seared to perfection with rich pan gravy, served over seasoned creamy pasta or savory mashed potatoes.",
        image: "assets/images/lamb-chops-pasta.jpg",
        allowStyleChoice: false,
        limitedStock: 5,
        condimentOptions: ["Rosemary Garlic Pan Jus", "Balsamic Glaze Drizzle"]
    },
    {
        id: "seasoned-fries",
        name: "Fresh Seasoned Fries",
        price: 5.00,
        category: "sides",
        tag: "Fresh Cut 🍟",
        badgeColor: "bg-yellow-400 text-black",
        description: "Crispy, golden fries tossed hot out of the fryer in our proprietary Jersey Stax savory seasoning blend.",
        image: "assets/images/crops/seasoned-fries-basket.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Side Secret Sauce (+$0.75)", "Side Cheese Sauce (+$1.25)", "Ketchup", "Ranch"]
    },
    {
        id: "loaded-fries",
        name: "Jersey Stax Loaded Fries",
        price: 8.99,
        category: "sides",
        tag: "Heavy Hitter 🔥",
        badgeColor: "bg-red-600 text-white",
        description: "A mountain of fresh seasoned fries drenched in warm melted cheese sauce, chopped seasoned meat, grilled onions, and drizzled with signature secret sauce.",
        image: "assets/images/loaded-fries.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Jalapeño Slices (+$0.75)", "Extra Secret Sauce", "Bacon Crumbles (+$1.00)"]
    },
    {
        id: "honey-bbq-wings",
        name: "Honey BBQ Wings & Fries (6 pc)",
        price: 12.99,
        category: "sides",
        tag: "Customer Favorite 🍗",
        badgeColor: "bg-amber-600 text-white",
        description: "6 whole jumbo fried chicken wings drenched in sweet smoky honey BBQ glaze, served with a mountain of fresh seasoned fries and house dipping sauce.",
        image: "assets/images/crops/wings-honey-bbq.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Ranch Dip", "Blue Cheese Dip", "Extra Honey BBQ", "Jersey Hot Sauce"]
    },
    {
        id: "jerk-wings",
        name: "Jerk Wings & Fries (6 pc)",
        price: 12.99,
        category: "sides",
        tag: "Caribbean Heat 🔥",
        badgeColor: "bg-red-600 text-white",
        description: "6 whole jumbo wings glazed in authentic spicy Jamaican jerk barbecue sauce, served with seasoned fries and cooling dip.",
        image: "assets/images/crops/wings-jerk.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Ranch Dip", "Blue Cheese Dip", "Extra Jerk Glaze"]
    },
    {
        id: "bowl-chopped-cheese",
        name: "Chopped Cheese Stax Fries Bowl",
        price: 13.99,
        category: "sides",
        tag: "Loaded Bowl ⭐",
        badgeColor: "bg-amber-500 text-black font-extrabold",
        description: "Loaded with Protein, Cheese Sauce & Toppings! A bowl of hot seasoned fries drenched in warm melted cheese sauce, fresh chopped griddle beef, caramelized onions, and signature Burger Blast Sauce.",
        image: "assets/images/crops/bowl-beef-stax.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Jalapeño Slices (+$0.75)", "Extra Burger Blast Sauce", "Grilled Onions"]
    },
    {
        id: "bowl-chicken-cutlet",
        name: "Chicken Cutlet Stax Fries Bowl",
        price: 13.99,
        category: "sides",
        tag: "Loaded Bowl 🍗",
        badgeColor: "bg-yellow-400 text-black font-extrabold",
        description: "Fresh seasoned fries loaded with diced crispy fried chicken cutlet, melted cheese sauce, and Fire Kick Chipotle Sauce drizzle.",
        image: "assets/images/crops/bowl-chicken-stax.jpg",
        allowStyleChoice: false,
        condimentOptions: ["Extra Chipotle Sauce", "Ranch Drizzle", "Jalapeños"]
    },
    {
        id: "pineapple-koolaid-blueberry",
        name: "Pineapple Kool-Aid: Blueberry Lemonade",
        price: 4.00,
        category: "drinks",
        tag: "Signature Drink 🫐",
        badgeColor: "bg-blue-600 text-white",
        description: "Ice cold, electric sapphire blue lemonade Kool-Aid infused with tropical pineapple juice over cracked ice. Sweet, tart, and built different.",
        image: "assets/images/crops/koolaid-blueberry-cup.jpg",
        allowStyleChoice: false,
        iceOptions: ["Regular Ice (Crisp & Frosty)", "Light Ice (Extra Kool-Aid)", "Extra Cracked Ice", "No Ice (Chilled Liquid Only)"],
        condimentOptions: ["Fresh Lemon Wheel", "Extra Pineapple Infusion"]
    },
    {
        id: "pineapple-koolaid-tropical",
        name: "Viral Pineapple Kool-Aid: Tropical Gold",
        price: 4.00,
        category: "drinks",
        tag: "Viral Sensation 🍍",
        badgeColor: "bg-amber-400 text-black font-black",
        description: "The viral sensation! Ice cold, sweet crushed tropical pineapple Kool-Aid served in our signature 24oz commemorative cup with Righteous Eatz emblem.",
        image: "assets/images/crops/koolaid-pineapple-cup.jpg",
        allowStyleChoice: false,
        iceOptions: ["Regular Ice (Crisp & Frosty)", "Light Ice (Extra Kool-Aid)", "Extra Cracked Ice", "No Ice (Chilled Liquid Only)"],
        condimentOptions: ["Fresh Lemon Wheel", "Extra Pineapple Infusion", "Cracked Ice Cup"]
    },
    {
        id: "pineapple-koolaid-swirl",
        name: "Pineapple Kool-Aid: Jersey Sunset Swirl",
        price: 4.50,
        category: "drinks",
        tag: "Secret Mix Lab 🌅",
        badgeColor: "bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 text-white",
        description: "The ultimate tie-dye drink! Half Blueberry Lemonade Kool-Aid layered over Half Tropical Punch with sweet pineapple essence.",
        image: "assets/images/crops/koolaid-swirl-cup.jpg",
        allowStyleChoice: false,
        iceOptions: ["Regular Ice (Crisp & Frosty)", "Light Ice (Extra Kool-Aid)", "Extra Cracked Ice", "No Ice (Chilled Liquid Only)"],
        condimentOptions: ["Fresh Lemon Wheel", "Fruit Garnish Wheel", "Extra Pineapple Infusion"]
    }
];

// Truck Live Location Schedule & Route Data
const TRUCK_SCHEDULE = [
    {
        day: "Today",
        date: "Friday, Nov 27",
        status: "Open Now",
        locationName: "Downtown Innovation Quarter",
        address: "401 E 4th St, Winston-Salem, NC 27101",
        coords: [36.0987, -80.2415],
        hours: "11:30 AM - 8:30 PM",
        note: "Parked right next to the park & brewery! Look for the giant royal blue truck with glowing neon OPEN sign."
    },
    {
        day: "Saturday",
        date: "Saturday, Nov 28",
        status: "Next Up",
        locationName: "Piedmont Triad Brew Hub",
        address: "600 S Elm St, Greensboro, NC 27406",
        coords: [36.0645, -79.7915],
        hours: "12:00 PM - 9:00 PM",
        note: "Oxtail Cheesesteak Drop at 2:00 PM sharp! Live music on the patio."
    },
    {
        day: "Sunday",
        date: "Sunday, Nov 29",
        status: "Scheduled",
        locationName: "Righteous Eatz Sunday Block Pop-up",
        address: "1250 Peters Creek Pkwy, Winston-Salem, NC",
        coords: [36.0712, -80.2642],
        hours: "1:00 PM - 7:00 PM",
        note: "Sunday dinner plates: Lamb Chops, Oxtail Pasta & Chopped Cheese Stax!"
    },
    {
        day: "Tuesday",
        date: "Tuesday, Dec 1",
        status: "Scheduled",
        locationName: "Research Park Food Truck Plaza",
        address: "8000 Regency Pkwy, Cary, NC",
        coords: [35.7483, -78.8021],
        hours: "11:00 AM - 3:00 PM",
        note: "Lunch rush special: Express pickup lane for scheduled orders!"
    }
];

// Crowdsourced Location Voting Candidates
const VOTE_LOCATIONS = [
    { id: 1, name: "Foothills Brewing (Downtown Winston-Salem)", votes: 42, target: 50 },
    { id: 2, name: "Greensboro Coliseum District", votes: 38, target: 50 },
    { id: 3, name: "Wake Forest University Campus Corner", votes: 47, target: 50 },
    { id: 4, name: "High Point University Promenade", votes: 29, target: 50 },
    { id: 5, name: "Charlotte Art District / NoDa Pop-Up", votes: 34, target: 50 }
];

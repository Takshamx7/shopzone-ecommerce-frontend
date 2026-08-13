/* =========================================================
   ShopZone Product Dataset
   All product cards are generated from this single data source.
   ========================================================= */

const PRODUCTS = [
    {
        id: 1,
        name: "AeroBook 15 Intel Core Laptop",
        category: "Electronics",
        price: 54999,
        originalPrice: 69999,
        discount: 21,
        rating: 4.6,
        reviews: 1284,
        popularity: 98,
        image: "images/products/product-1.svg",
        description: "A practical 15-inch laptop for study, office work, browsing and everyday productivity.",
        specifications: {
            "Processor": "Intel Core i5",
            "RAM": "16 GB",
            "Storage": "512 GB SSD",
            "Display": "15.6-inch Full HD",
            "Warranty": "1 Year"
        }
    },
    {
        id: 2,
        name: "PixelPro X5 5G Smartphone",
        category: "Mobiles",
        price: 28999,
        originalPrice: 34999,
        discount: 17,
        rating: 4.5,
        reviews: 2450,
        popularity: 97,
        image: "images/products/product-2.svg",
        description: "A feature-packed 5G smartphone with a bright display and all-day battery.",
        specifications: {
            "Network": "5G",
            "RAM": "8 GB",
            "Storage": "128 GB",
            "Camera": "50 MP",
            "Battery": "5000 mAh"
        }
    },
    {
        id: 3,
        name: "SoundBeat Wireless Headphones",
        category: "Electronics",
        price: 2499,
        originalPrice: 3999,
        discount: 38,
        rating: 4.3,
        reviews: 3180,
        popularity: 95,
        image: "images/products/product-3.svg",
        description: "Comfortable wireless headphones with clear audio and long battery life.",
        specifications: {
            "Connection": "Bluetooth 5.3",
            "Battery": "40 Hours",
            "Microphone": "Built-in",
            "Charging": "USB-C",
            "Warranty": "1 Year"
        }
    },
    {
        id: 4,
        name: "UrbanFit Running Shoes",
        category: "Fashion",
        price: 1799,
        originalPrice: 2999,
        discount: 40,
        rating: 4.4,
        reviews: 940,
        popularity: 91,
        image: "images/products/product-4.svg",
        description: "Lightweight everyday running shoes designed for comfort and active lifestyles.",
        specifications: {
            "Material": "Mesh",
            "Sole": "Rubber",
            "Use": "Running / Walking",
            "Fit": "Regular",
            "Care": "Wipe Clean"
        }
    },
    {
        id: 5,
        name: "HomeBrew Automatic Coffee Maker",
        category: "Home",
        price: 3999,
        originalPrice: 5499,
        discount: 27,
        rating: 4.2,
        reviews: 621,
        popularity: 84,
        image: "images/products/product-5.svg",
        description: "Compact coffee maker for quick morning brews at home or in a small office.",
        specifications: {
            "Capacity": "1.2 L",
            "Power": "900 W",
            "Type": "Automatic",
            "Material": "Food-grade plastic",
            "Warranty": "1 Year"
        }
    },
    {
        id: 6,
        name: "Learn Python From Scratch",
        category: "Books",
        price: 599,
        originalPrice: 899,
        discount: 33,
        rating: 4.7,
        reviews: 1870,
        popularity: 90,
        image: "images/products/product-6.svg",
        description: "A beginner-friendly guide to Python programming with practical examples and exercises.",
        specifications: {
            "Format": "Paperback",
            "Pages": "420",
            "Language": "English",
            "Edition": "2026",
            "Level": "Beginner"
        }
    },
    {
        id: 7,
        name: "FlexiYoga Non-Slip Mat",
        category: "Sports",
        price: 799,
        originalPrice: 1299,
        discount: 38,
        rating: 4.5,
        reviews: 1150,
        popularity: 88,
        image: "images/products/product-7.svg",
        description: "Cushioned non-slip yoga mat suitable for home workouts and stretching.",
        specifications: {
            "Thickness": "6 mm",
            "Material": "TPE",
            "Length": "183 cm",
            "Texture": "Non-slip",
            "Carry Strap": "Included"
        }
    },
    {
        id: 8,
        name: "GlowCare Daily Face Wash",
        category: "Beauty",
        price: 349,
        originalPrice: 499,
        discount: 30,
        rating: 4.1,
        reviews: 740,
        popularity: 79,
        image: "images/products/product-8.svg",
        description: "A gentle daily face wash for a clean and refreshed skincare routine.",
        specifications: {
            "Size": "150 ml",
            "Type": "Face Wash",
            "Skin Type": "Normal",
            "Fragrance": "Mild",
            "Use": "Daily"
        }
    },
    {
        id: 9,
        name: "FreshBasket Organic Rice 5 kg",
        category: "Grocery",
        price: 699,
        originalPrice: 849,
        discount: 18,
        rating: 4.4,
        reviews: 510,
        popularity: 82,
        image: "images/products/product-9.svg",
        description: "Premium long-grain rice packed for everyday family meals.",
        specifications: {
            "Weight": "5 kg",
            "Type": "Long Grain",
            "Pack": "Single",
            "Quality": "Premium",
            "Origin": "India"
        }
    },
    {
        id: 10,
        name: "VisionView 43-inch Smart TV",
        category: "Electronics",
        price: 32999,
        originalPrice: 44999,
        discount: 27,
        rating: 4.5,
        reviews: 910,
        popularity: 94,
        image: "images/products/product-10.svg",
        description: "A modern smart TV with a sharp 4K display and popular streaming support.",
        specifications: {
            "Screen": "43-inch",
            "Resolution": "4K UHD",
            "OS": "Smart TV OS",
            "Connectivity": "Wi-Fi / Bluetooth",
            "Warranty": "1 Year"
        }
    },
    {
        id: 11,
        name: "PowerMax 20000mAh Power Bank",
        category: "Electronics",
        price: 1499,
        originalPrice: 2199,
        discount: 32,
        rating: 4.4,
        reviews: 2260,
        popularity: 93,
        image: "images/products/product-11.svg",
        description: "High-capacity power bank with multiple ports for travel and daily backup.",
        specifications: {
            "Capacity": "20000 mAh",
            "Ports": "USB-A + USB-C",
            "Fast Charge": "Supported",
            "Display": "Digital",
            "Warranty": "1 Year"
        }
    },
    {
        id: 12,
        name: "Classic Denim Jacket",
        category: "Fashion",
        price: 1999,
        originalPrice: 3299,
        discount: 39,
        rating: 4.2,
        reviews: 430,
        popularity: 80,
        image: "images/products/product-12.svg",
        description: "A versatile denim jacket designed for casual everyday outfits.",
        specifications: {
            "Material": "Denim",
            "Fit": "Regular",
            "Closure": "Button",
            "Pattern": "Solid",
            "Wash": "Machine Wash"
        }
    },
    {
        id: 13,
        name: "ErgoWork Study Chair",
        category: "Home",
        price: 6999,
        originalPrice: 8999,
        discount: 22,
        rating: 4.3,
        reviews: 690,
        popularity: 87,
        image: "images/products/product-13.svg",
        description: "An ergonomic study chair with adjustable height and supportive back design.",
        specifications: {
            "Material": "Mesh + Foam",
            "Adjustable": "Height",
            "Armrests": "Fixed",
            "Wheels": "5",
            "Warranty": "1 Year"
        }
    },
    {
        id: 14,
        name: "MCA Interview Preparation Guide",
        category: "Books",
        price: 449,
        originalPrice: 699,
        discount: 36,
        rating: 4.6,
        reviews: 860,
        popularity: 92,
        image: "images/products/product-14.svg",
        description: "Interview-focused preparation guide covering technical and HR fundamentals.",
        specifications: {
            "Format": "Paperback",
            "Pages": "310",
            "Language": "English",
            "Edition": "2026",
            "Level": "Student"
        }
    },
    {
        id: 15,
        name: "ProSport Adjustable Dumbbells",
        category: "Sports",
        price: 2799,
        originalPrice: 3999,
        discount: 30,
        rating: 4.4,
        reviews: 780,
        popularity: 86,
        image: "images/products/product-15.svg",
        description: "Compact adjustable dumbbells for strength training at home.",
        specifications: {
            "Weight": "20 kg set",
            "Type": "Adjustable",
            "Material": "Cast Iron",
            "Grip": "Textured",
            "Use": "Home Gym"
        }
    },
    {
        id: 16,
        name: "PureGlow Moisturizing Cream",
        category: "Beauty",
        price: 499,
        originalPrice: 699,
        discount: 29,
        rating: 4.2,
        reviews: 540,
        popularity: 77,
        image: "images/products/product-16.svg",
        description: "Lightweight moisturizing cream for a simple daily skincare routine.",
        specifications: {
            "Size": "100 g",
            "Type": "Moisturizer",
            "Skin Type": "Normal / Dry",
            "Texture": "Light",
            "Use": "Daily"
        }
    },
    {
        id: 17,
        name: "SmartFit Fitness Band",
        category: "Mobiles",
        price: 2299,
        originalPrice: 3499,
        discount: 34,
        rating: 4.0,
        reviews: 1320,
        popularity: 89,
        image: "images/products/product-17.svg",
        description: "Fitness band with activity tracking, notifications and sleep monitoring.",
        specifications: {
            "Display": "AMOLED",
            "Battery": "10 Days",
            "Water Resistance": "5 ATM",
            "Tracking": "Steps / Sleep",
            "Connection": "Bluetooth"
        }
    },
    {
        id: 18,
        name: "NutriChoice Almonds 500 g",
        category: "Grocery",
        price: 549,
        originalPrice: 699,
        discount: 21,
        rating: 4.5,
        reviews: 350,
        popularity: 75,
        image: "images/products/product-18.svg",
        description: "Premium almonds packed for snacks, breakfast and everyday nutrition.",
        specifications: {
            "Weight": "500 g",
            "Type": "Almonds",
            "Pack": "Single",
            "Storage": "Cool & Dry",
            "Origin": "India"
        }
    },
    {
        id: 19,
        name: "AirFlow Mini Table Fan",
        category: "Home",
        price: 1199,
        originalPrice: 1699,
        discount: 29,
        rating: 4.1,
        reviews: 670,
        popularity: 78,
        image: "images/products/product-19.svg",
        description: "Compact table fan with multiple speed levels for desks and bedside use.",
        specifications: {
            "Speed": "3 Levels",
            "Power": "45 W",
            "Oscillation": "Yes",
            "Control": "Button",
            "Warranty": "1 Year"
        }
    },
    {
        id: 20,
        name: "KeyPro Wireless Keyboard & Mouse",
        category: "Electronics",
        price: 1299,
        originalPrice: 1999,
        discount: 35,
        rating: 4.3,
        reviews: 1540,
        popularity: 96,
        image: "images/products/product-20.svg",
        description: "A practical wireless keyboard and mouse combo for laptops and desktops.",
        specifications: {
            "Connection": "2.4 GHz Wireless",
            "Keyboard": "Full Size",
            "Mouse": "Optical",
            "Battery": "AAA",
            "Compatibility": "Windows / macOS"
        }
    }
];

/* Helper function used by multiple JavaScript files. */
function getProductById(id) {
    return PRODUCTS.find(product => product.id === Number(id));
}

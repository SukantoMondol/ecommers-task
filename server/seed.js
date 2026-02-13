import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Products from './models/productModel.js';

dotenv.config();

const seedData = [
    {
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        brand: "Adidas",
        title: "Adidas Ultraboost 5 Running Shoes - Black",
        rating: 4.8,
        reviews: 1250,
        sellPrice: 2999,
        orders: "5000+",
        mrp: "4999",
        discount: 40,
        category: "men"
    },
    {
        img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop",
        brand: "Nike",
        title: "Nike Dunk High Custom Sneakers - White",
        rating: 4.7,
        reviews: 980,
        sellPrice: 3499,
        orders: "3200+",
        mrp: "5499",
        discount: 36,
        category: "men"
    },
    {
        img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
        brand: "Puma",
        title: "Puma RS-X Efekt Perf Sneakers",
        rating: 4.5,
        reviews: 720,
        sellPrice: 2799,
        orders: "2100+",
        mrp: "4499",
        discount: 38,
        category: "men"
    },
    {
        img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
        brand: "Adidas",
        title: "Adidas Superstar Classic Shoes - White",
        rating: 4.6,
        reviews: 2100,
        sellPrice: 1999,
        orders: "8500+",
        mrp: "3499",
        discount: 43,
        category: "men"
    },
    {
        img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop",
        brand: "Adidas",
        title: "Adidas Stan Smith Shoes - White Green",
        rating: 4.9,
        reviews: 3200,
        sellPrice: 2499,
        orders: "12000+",
        mrp: "3999",
        discount: 38,
        category: "women"
    },
    {
        img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
        brand: "Nike",
        title: "Nike Air Force 1 07 - Triple White",
        rating: 4.8,
        reviews: 4500,
        sellPrice: 2799,
        orders: "15000+",
        mrp: "4495",
        discount: 38,
        category: "women"
    },
    {
        img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
        brand: "Puma",
        title: "Puma Carina 2.0 Women's Sneakers - Pink",
        rating: 4.4,
        reviews: 560,
        sellPrice: 1899,
        orders: "1800+",
        mrp: "2999",
        discount: 37,
        category: "women"
    },
    {
        img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop",
        brand: "Skechers",
        title: "Skechers GO WALK Flex Women - Mauve",
        rating: 4.6,
        reviews: 890,
        sellPrice: 2499,
        orders: "3500+",
        mrp: "3999",
        discount: 38,
        category: "women"
    },
    {
        img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop",
        brand: "Adidas",
        title: "Adidas FortaRun 2.0 Kids Shoes - Blue",
        rating: 4.7,
        reviews: 340,
        sellPrice: 1499,
        orders: "900+",
        mrp: "2499",
        discount: 40,
        category: "child"
    },
    {
        img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=400&fit=crop",
        brand: "Nike",
        title: "Nike Star Runner 4 Kids - Blue/White",
        rating: 4.5,
        reviews: 280,
        sellPrice: 1799,
        orders: "750+",
        mrp: "2795",
        discount: 36,
        category: "child"
    },
    {
        img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop",
        brand: "Puma",
        title: "Puma Smash 3.0 Leather Kids Sneakers",
        rating: 4.3,
        reviews: 210,
        sellPrice: 1299,
        orders: "650+",
        mrp: "1999",
        discount: 35,
        category: "child"
    },
    {
        img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
        brand: "Skechers",
        title: "Skechers S Lights Vortex Flash Kids",
        rating: 4.8,
        reviews: 450,
        sellPrice: 1699,
        orders: "1200+",
        mrp: "2699",
        discount: 37,
        category: "child"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to database.');

        await Products.deleteMany({});
        console.log('Cleared existing products.');

        await Products.insertMany(seedData);
        console.log(`Seeded ${seedData.length} products.`);

        await mongoose.disconnect();
        console.log('Done. Disconnected.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding:', error.message);
        process.exit(1);
    }
};

seedDB();

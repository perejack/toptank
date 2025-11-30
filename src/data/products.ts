export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
  capacity?: string;
  description?: string;
}

export const products: Product[] = [
  {
    id: "10000l-deluxe-cylindrical",
    name: "10,000l Deluxe Cylindrical Tank",
    price: 120713,
    originalPrice: 134125,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-116-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "10,000 Litres",
    description: "Premium quality deluxe water storage tank with superior UV protection and 5-layer construction for maximum durability."
  },
  {
    id: "10000l-standard-cylindrical",
    name: "10,000l Standard Cylindrical Tank",
    price: 91800,
    originalPrice: 102000,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-86-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "10,000 Litres",
    description: "High-quality standard cylindrical tank ideal for residential and commercial water storage needs."
  },
  {
    id: "1000l-deluxe-cylindrical",
    name: "1000l Deluxe Cylindrical Tank",
    price: 12150,
    originalPrice: 13500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-86-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,000 Litres",
    description: "Compact deluxe tank perfect for homes and small businesses with reliable water storage."
  },
  {
    id: "1000l-standard-cylindrical",
    name: "1000l Standard Cylindrical Tank",
    price: 9563,
    originalPrice: 10625,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-86-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,000 Litres",
    description: "Affordable and reliable water storage solution for everyday use."
  },
  {
    id: "100l-deluxe-cylindrical",
    name: "100l Deluxe Cylindrical Tank",
    price: 2813,
    originalPrice: 3125,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-86-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "100 Litres",
    description: "Small capacity tank ideal for backup water storage or limited spaces."
  },
  {
    id: "100l-standard-cylindrical",
    name: "100l Standard Cylindrical Tank",
    price: 2250,
    originalPrice: 2500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-86-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "100 Litres",
    description: "Entry-level water storage tank for basic needs."
  },
  {
    id: "100l-handwash-basin",
    name: "100litre Handwash Basin",
    price: 7650,
    originalPrice: 8500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACBASIN02_2-500x500.jpg",
    category: "Accessories",
    capacity: "100 Litres",
    description: "Portable handwash basin with stand, perfect for events and outdoor activities."
  },
  {
    id: "115cm-pe-manhole",
    name: "115cm PE Manhole",
    price: 17550,
    originalPrice: 19500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACMAN02_NA_1-500x500.jpg",
    category: "Accessories",
    description: "Durable polyethylene manhole cover for underground tank access."
  },
  {
    id: "15000l-deluxe-cylindrical",
    name: "15,000l Deluxe Cylindrical Tank",
    price: 214763,
    originalPrice: 238625,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-118-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "15,000 Litres",
    description: "Large capacity deluxe tank for industrial and commercial applications."
  },
  {
    id: "15000l-standard-cylindrical",
    name: "15,000l Standard Cylindrical Tank",
    price: 178988,
    originalPrice: 198875,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-118-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "15,000 Litres",
    description: "High-volume water storage for demanding commercial needs."
  },
  {
    id: "170cm-pe-manhole",
    name: "170cm PE Manhole",
    price: 27000,
    originalPrice: 30000,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACMAN03_2-500x500.jpg",
    category: "Accessories",
    description: "Extra-large manhole cover for easy maintenance access."
  },
  {
    id: "180l-garbage-bin",
    name: "180litre Garbage Bin with Wheels",
    price: 13050,
    originalPrice: 14500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACBIN17_Red_1-500x500.jpg",
    category: "Accessories",
    capacity: "180 Litres",
    description: "Heavy-duty mobile garbage bin for commercial and residential use."
  },
  {
    id: "190cm-pe-manhole",
    name: "190cm PE Manhole",
    price: 32175,
    originalPrice: 35750,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACMAN03_2-1-500x500.jpg",
    category: "Accessories",
    description: "Premium large-diameter manhole for underground installations."
  },
  {
    id: "1-tonne-pallet",
    name: "1tonne Pallet",
    price: 8550,
    originalPrice: 9500,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACPLT02_Black_3-500x500.jpg",
    category: "Accessories",
    description: "Industrial-grade plastic pallet for storage and transportation."
  },
  {
    id: "2000l-deluxe-cylindrical",
    name: "2,000l Deluxe Cylindrical Tank",
    price: 22725,
    originalPrice: 25250,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-103-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "2,000 Litres",
    description: "Mid-range deluxe tank perfect for growing households and businesses."
  },
  {
    id: "2000l-standard-cylindrical",
    name: "2,000l Standard Cylindrical Tank",
    price: 17100,
    originalPrice: 19000,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-103-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "2,000 Litres",
    description: "Popular size for residential water storage needs."
  },
  {
    id: "1000l-deluxe-cylindrical-alt",
    name: "1,000l Deluxe Cylindrical Tank",
    price: 12938,
    originalPrice: 14375,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-99-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,000 Litres",
    description: "Alternative deluxe model with enhanced features."
  },
  {
    id: "1000l-standard-cylindrical-alt",
    name: "1,000l Standard Cylindrical Tank",
    price: 9563,
    originalPrice: 10625,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-69-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,000 Litres",
    description: "Budget-friendly water storage solution."
  },
  {
    id: "1000l-nestable-tank",
    name: "1,000litre Nestable Tank",
    price: 13275,
    originalPrice: 14750,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/LACNES01_Black_1-scaled-e1621254777975-500x500.jpg",
    category: "Specialty Tanks",
    capacity: "1,000 Litres",
    description: "Space-saving design that nests when empty for efficient storage."
  },
  {
    id: "1000l-rectangular-loft",
    name: "1,000litre Rectangular Loft Tank",
    price: 14738,
    originalPrice: 16375,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/05/LACREC05_Black_1-9-500x500.jpg",
    category: "Loft Tanks",
    capacity: "1,000 Litres",
    description: "Rectangular design perfect for loft installations in limited spaces."
  },
  {
    id: "1500l-deluxe-cylindrical",
    name: "1,500l Deluxe Cylindrical Tank",
    price: 17888,
    originalPrice: 19875,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-101-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,500 Litres",
    description: "Versatile capacity for medium-sized households."
  },
  {
    id: "1500l-standard-cylindrical",
    name: "1,500l Standard Cylindrical Tank",
    price: 13613,
    originalPrice: 15125,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-101-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,500 Litres",
    description: "Cost-effective solution for reliable water storage."
  },
  {
    id: "1900l-deluxe-cylindrical",
    name: "1,900l Deluxe Cylindrical Tank",
    price: 20813,
    originalPrice: 23125,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-101-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,900 Litres",
    description: "Optimal capacity for larger homes and small institutions."
  },
  {
    id: "1900l-standard-cylindrical",
    name: "1,900l Standard Cylindrical Tank",
    price: 15300,
    originalPrice: 17000,
    discount: 10,
    image: "https://www.toptank.com/wp-content/uploads/2021/04/TANKS-1-1-scaled-1-e1617825347905-101-500x500.jpeg",
    category: "Cylindrical Tanks",
    capacity: "1,900 Litres",
    description: "Reliable water storage at an affordable price point."
  }
];

export const categories = [
  "All Products",
  "Cylindrical Tanks",
  "Loft Tanks",
  "Specialty Tanks",
  "Accessories"
];

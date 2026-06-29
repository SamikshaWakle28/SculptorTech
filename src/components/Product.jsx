import React from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Products = () => {
  const products = [
    {
      id: 1,
      title: 'SculptorTech E-Business Solution',
      points: [
       // 'E-commerce web and mobile application development',
        'Multi-store/vendor or single-store/vendor platform that allows businesses to sell any type of product through a unified web and mobile application',
        'Customizable product catalog with categories, pricing, images, and detailed descriptions for flexible product management',
        'Secure user authentication, cart system, and multiple payment gateway integrations for smooth purchasing experience',
        'Admin panel to manage orders, customers, inventory, and track overall sales performance in real-time',
  ],
      logo: 'https://simicart.com/wp-content/uploads/eCommerce-logo.jpg',
      image:[
        'https://img.freepik.com/premium-photo/ecommerce-banner_1281315-1945.jpg',
      ],
      link: 'https://saptdhanya.sculptortechpvtltd.com/',
    },
    {
      id: 2,
      title: 'Car Rental',
      points: [
        'Development of a complete car rental web and mobile application',
        'User-friendly system for quick and easy vehicle booking',
        'Search & compare vehicles',
        'Fleet management tools',
        'Secure online payments',
      ],
      logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCtblfdv6WiEvoE8tw6pnmrAZNfzACI7GrQw&s',
      image:
        'https://themewagon.com/wp-content/uploads/2020/04/carbook-1.jpg',
      link: 'https://carleasepro.sculptortechpvtltd.com/adminlogin',
    },
    {
      id: 3,
      title: 'AI Campaign (Student Shortlisting)',
      points: [
        'AI-based interview system for recruitment',
        'Conduct multiple candidate interviews simultaneously',
        'Helps select the best candidate efficiently',
        'Saves time for colleges & recruiters',
      ],
      logo: 'data:image/png;base64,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',
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200',
      link: '#',
    },
  ];

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950">
      
<div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Our Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-cyan-500 mx-auto rounded" />
        </div>
        {/* Products */}
        <div className="space-y-4">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col md:flex-row items-center gap-10 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >

              {/* Image */}
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={product.image}
                alt={product.title}
                className="w-full md:w-1/2 h-90 object-cover rounded-2xl shadow-lg"
              />

              {/* Content */}
              <div className="md:w-1/2">

                {/* Logo + Title */}
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={product.logo}
                    alt={`${product.title} logo`}
                    className="w-14 h-14 object-contain rounded-xl border bg-white p-1 shadow"
                  />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {product.title}
                  </h3>
                </div>

                {/* Points */}
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  {product.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-500 text-lg">•</span>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-br from-cyan-600 to-green-100 text-black rounded-xl hover:scale-105 transition"
                 
                >
                  View Product <ExternalLink size={18} />
                </a>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;
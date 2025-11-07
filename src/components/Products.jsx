import React from 'react';
import { motion } from 'framer-motion';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Alimento Premium para Perros",
      description: "Nutrición completa y balanceada para perros adultos. Rico en proteínas y vitaminas.",
      price: 45.99,
      category: "Alimento"
    },
    {
      id: 2,
      name: "Alimento Premium para Gatos",
      description: "Fórmula especial para gatos con ingredientes naturales y omega 3.",
      price: 38.99,
      category: "Alimento"
    },
    {
      id: 3,
      name: "Collar Antipulgas",
      description: "Protección efectiva contra pulgas y garrapatas por hasta 8 meses.",
      price: 22.50,
      category: "Higiene"
    },
    {
      id: 4,
      name: "Shampoo Medicado",
      description: "Shampoo hipoalergénico para mascotas con piel sensible.",
      price: 15.99,
      category: "Higiene"
    },
    {
      id: 5,
      name: "Juguete Interactivo",
      description: "Estimula la inteligencia de tu mascota mientras se divierte.",
      price: 18.50,
      category: "Juguetes"
    },
    {
      id: 6,
      name: "Cama Ortopédica",
      description: "Colchón de espuma viscoelástica para el descanso ideal de tu mascota.",
      price: 65.00,
      category: "Accesorios"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Nuestros Productos
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Productos de la más alta calidad para el cuidado y bienestar de tu mascota
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Product Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-primary text-sm font-semibold px-4 py-2 bg-white rounded-full">
                  {product.category}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    ${product.price.toFixed(2)}
                  </div>
                  <button className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors duration-300 text-sm font-semibold">
                    Consultar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
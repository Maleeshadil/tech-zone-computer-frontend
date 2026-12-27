import { Link } from "react-router-dom";

const categories = [
  { label: "Laptops",        image: "/categories/laptop.jpg",      query: "Laptop" },
  { label: "Desktops",       image: "/categories/desktop.jpg",     query: "Desktop" },
  { label: "Graphics Cards", image: "/categories/gpu.jpg",         query: "GPU" },
  { label: "Headphones",     image: "/categories/headphones.jpg",  query: "Headphone" },
  { label: "Keyboards",      image: "/categories/keyboard.jpg",    query: "Keyboard" },
  { label: "Mouse",           image: "/categories/mouse.jpg",       query: "Mouse" },
  { label: "Storage",        image: "/categories/storage.jpg",     query: "Storage" },
  { label: "Accessories",    image: "/categories/accessories.jpg", query: "Accessory" },
];

const CategorySection = () => {
  return (
    <section className="bg-[#060c1a] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-lg md:text-2xl font-bold text-white font-inter">
            Shop by <span className="home-header-section-h1 font-cormorant">Category</span>
          </h2>
          <p className="text-gray-400 mt-2 text-base font-inter">
            Find exactly what you need from our wide range of categories
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to={`/products?category=${cat.query}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-[160px] sm:h-[180px] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060c1a] via-[#060c1a]/40 to-transparent" />
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-sm font-inter font-semibold tracking-wide">
                  {cat.label}
                </h3>
                <p className="text-blue-400 text-xs font-inter mt-0.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Shop now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;

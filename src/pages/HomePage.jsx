import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';

export const HomePage = () => {
  const { products, loading, error } = useProducts();
  
  // Get 4 featured products (e.g., from electronics and jewelery)
  const featuredProducts = products.filter(p => 
    p.category === 'electronics' || p.category === 'jewelery'
  ).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface-950 text-white py-24 sm:py-32 flex items-center">
        {/* Abstract Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-primary-600/20 blur-3xl opacity-50 mix-blend-screen"></div>
          <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-violet-600/20 blur-3xl opacity-50 mix-blend-screen"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/10">
              <Sparkles className="w-4 h-4 text-primary-300" />
              <span className="text-sm font-medium text-primary-100">Discover the New Collection</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
              Elevate Your <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-violet-400">
                Everyday Lifestyle.
              </span>
            </h1>
            
            <p className="text-xl text-surface-300 mb-10 max-w-2xl leading-relaxed">
              Experience unparalleled quality and design. Curated essentials designed for modern living, bringing elegance to your daily routine.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/products" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-600 rounded-full hover:bg-primary-500 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)]"
              >
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/products" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                View Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-surface-900 mb-4">Featured Products</h2>
              <p className="text-surface-500 max-w-2xl">Handpicked selections to upgrade your collection.</p>
            </div>
            <Link 
              to="/products" 
              className="hidden sm:flex items-center text-primary-600 hover:text-primary-700 font-medium group"
            >
              View all
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="bg-white rounded-2xl border border-surface-200 overflow-hidden h-[400px] animate-pulse">
                  <div className="h-[250px] bg-surface-200"></div>
                  <div className="p-6">
                    <div className="h-4 bg-surface-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-surface-200 rounded w-1/2 mb-8"></div>
                    <div className="flex justify-between">
                      <div className="h-6 bg-surface-200 rounded w-1/4"></div>
                      <div className="h-10 w-10 bg-surface-200 rounded-xl"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex items-center justify-center">
              <p className="font-medium">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-10 sm:hidden">
            <Link 
              to="/products" 
              className="flex items-center justify-center w-full px-6 py-3 border border-surface-200 rounded-xl text-surface-900 font-medium hover:bg-surface-100 transition-colors"
            >
              View all products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

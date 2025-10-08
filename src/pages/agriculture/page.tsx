
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Agriculture() {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: 'tous', name: 'Tous les produits', icon: 'ri-plant-line' },
    { id: 'riz', name: 'Riz', icon: 'ri-seedling-line' },
    { id: 'legumes', name: 'Légumes', icon: 'ri-leaf-line' },
    { id: 'fruits', name: 'Fruits', icon: 'ri-apple-line' },
    { id: 'cereales', name: 'Céréales', icon: 'ri-wheat-line' }
  ];

  // Charger les produits depuis la base de données
  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/products-management`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      if (data.products) {
        setProducts(data.products.filter(product => product.status === 'active'));
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'tous' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.producer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <i className="ri-building-line text-white"></i>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</h1>
                <p className="text-xs text-gray-600">AgriConnect</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-blue-600 font-medium">Agriculture</Link>
              <Link to="/tourisme" className="text-gray-700 hover:text-blue-600 font-medium">Tourisme</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-16">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{backgroundImage: `url('https://readdy.ai/api/search-image?query=Lush%20green%20rice%20fields%20and%20vegetable%20farms%20in%20northern%20Senegal%20with%20farmers%20working%2C%20irrigation%20canals%2C%20fertile%20agricultural%20landscape%2C%20abundant%20harvest%2C%20modern%20farming%20techniques%2C%20vibrant%20colors&width=1200&height=400&seq=hero-agriculture&orientation=landscape')`}}>
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            RT-<span className="text-green-600">AgriConnect</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-6 max-w-2xl mx-auto">
            Découvrez les meilleurs produits agricoles de la zone nord. Connectez-vous directement avec nos producteurs locaux certifiés.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/221784722951?text=Bonjour, je souhaite devenir producteur sur RT-AgriConnect. Pouvez-vous me donner plus d'informations ?"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
            >
              Devenir Producteur
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className={`${category.icon} text-sm`}></i>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Produits Disponibles ({filteredProducts.length})
            </h2>
            <div className="flex items-center space-x-4">
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm pr-8">
                <option>Trier par prix</option>
                <option>Prix croissant</option>
                <option>Prix décroissant</option>
                <option>Disponibilité</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <i className="ri-loader-4-line text-3xl text-gray-400 animate-spin"></i>
              <p className="text-gray-500 mt-4">Chargement des produits...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-product-shop>
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-full h-48 object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                        <i className="ri-image-line text-gray-400 text-3xl"></i>
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      {product.certification && (
                        <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                          {product.certification}
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      {product.season && (
                        <span className="bg-white text-gray-900 px-2 py-1 rounded-full text-xs font-semibold">
                          {product.season}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <Link to={`/agriculture/${product.id}`} className="hover:text-green-600">
                          <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                        </Link>
                        <p className="text-sm text-gray-600">{product.producer}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{product.price}</p>
                        <p className="text-xs text-gray-500">CFA/{product.unit}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                      <span><i className="ri-box-line mr-1"></i>{product.quantity} {product.unit} disponibles</span>
                      <span><i className="ri-map-pin-line mr-1"></i>{product.location}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link
                        to={`/agriculture/${product.id}`}
                        className="flex-1 bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        <i className="ri-eye-line mr-2"></i>Voir le produit
                      </Link>
                      {product.whatsapp && (
                        <a
                          href={`https://wa.me/${product.whatsapp}?text=Bonjour, je suis intéressé par ${product.name} de ${product.producer}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <i className="ri-whatsapp-line"></i>
                        </a>
                      )}
                      {product.phone && (
                        <a
                          href={`tel:+${product.phone}`}
                          className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          <i className="ri-phone-line"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <i className="ri-building-line text-white"></i>
                </div>
                <span className="text-xl font-bold" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</span>
              </Link>
              <p className="text-gray-400 text-sm">
                Connectons les producteurs et acheteurs de Richard Toll pour un commerce agricole durable.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Catégories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => setSelectedCategory('riz')} className="hover:text-white">Riz</button></li>
                <li><button onClick={() => setSelectedCategory('legumes')} className="hover:text-white">Légumes</button></li>
                <li><button onClick={() => setSelectedCategory('fruits')} className="hover:text-white">Fruits</button></li>
                <li><button onClick={() => setSelectedCategory('cereales')} className="hover:text-white">Céréales</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/emploi" className="hover:text-white">RT-JobLink</Link></li>
                <li><Link to="/agriculture" className="hover:text-white">RT-AgriConnect</Link></li>
                <li><Link to="/tourisme" className="hover:text-white">RT-Découverte</Link></li>
                <li><Link to="/actualites" className="hover:text-white">Actualités</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p><i className="ri-map-pin-line mr-2"></i>Richard Toll, Sénégal</p>
                <p><i className="ri-phone-line mr-2"></i>+221 123 456 789</p>
                <p><i className="ri-mail-line mr-2"></i>agri@rt-nexus.sn</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 RT-Nexus AgriConnect. Tous droits réservés.</p>
            <a href="https://readdy.ai/?origin=logo" target="_blank" rel="noopener noreferrer" 
               className="text-gray-400 hover:text-white text-sm mt-2 md:mt-0">
              Powered by Readdy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

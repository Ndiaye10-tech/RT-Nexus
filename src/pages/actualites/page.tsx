
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Actualites() {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredArticles, setFeaturedArticles] = useState([]);

  const categories = [
    { id: 'tous', name: 'Toutes les actualités', icon: 'ri-news-line', color: 'gray' },
    { id: 'emploi', name: 'Emploi', icon: 'ri-briefcase-line', color: 'green' },
    { id: 'agriculture', name: 'Agriculture', icon: 'ri-plant-line', color: 'blue' },
    { id: 'tourisme', name: 'Tourisme', icon: 'ri-camera-line', color: 'orange' },
    { id: 'sport', name: 'Sport', icon: 'ri-football-line', color: 'red' },
    { id: 'politique', name: 'Politique', icon: 'ri-government-line', color: 'purple' },
    { id: 'education', name: 'Éducation', icon: 'ri-book-line', color: 'indigo' },
    { id: 'sante', name: 'Santé', icon: 'ri-heart-pulse-line', color: 'pink' },
    { id: 'culture', name: 'Culture', icon: 'ri-palette-line', color: 'yellow' },
    { id: 'economie', name: 'Économie', icon: 'ri-line-chart-line', color: 'teal' }
  ];

  // Charger les articles depuis Supabase
  const loadArticles = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/articles-management`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.articles) {
        setArticles(data.articles);
        setFeaturedArticles(data.articles.filter(article => article.featured));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des articles:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const filteredArticles = selectedCategory === 'tous' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      emploi: 'green',
      agriculture: 'blue',
      tourisme: 'orange',
      sport: 'red',
      politique: 'purple',
      education: 'indigo',
      sante: 'pink',
      culture: 'yellow',
      economie: 'teal'
    };
    return colors[category] || 'gray';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/" className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <i className="ri-building-line text-white text-xl"></i>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</h1>
                <p className="text-xs text-gray-600">Richard Toll Nexus</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Accueil</Link>
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-gray-700 hover:text-blue-600 font-medium">Agriculture</Link>
              <Link to="/tourisme" className="text-gray-700 hover:text-blue-600 font-medium">Tourisme</Link>
              <span className="text-blue-600 font-medium">Actualités</span>
            </nav>
            <button className="md:hidden p-2">
              <i className="ri-menu-line text-gray-700 text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-green-50 py-16">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20news%20and%20media%20center%20in%20Richard%20Toll%20Senegal%20with%20journalists%2C%20community%20members%2C%20digital%20screens%20showing%20local%20news%2C%20professional%20newsroom%20environment%2C%20information%20sharing%2C%20community%20engagement&width=1200&height=400&seq=hero-actualites&orientation=landscape')`}}>
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Actualités <span className="text-blue-600">Communautaires</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Restez informé des dernières nouvelles de : emploi, agriculture, tourisme et bien d'autres.
          </p>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">À la Une</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {featuredArticles.slice(0, 3).map((article) => (
                <Link 
                  key={article.id} 
                  to={`/actualites/${article.id}`}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {article.image_url && (
                    <img 
                      src={article.image_url} 
                      alt={article.title}
                      className="w-full h-48 object-cover object-top"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-${getCategoryColor(article.category)}-100 text-${getCategoryColor(article.category)}-700`}>
                        {categories.find(c => c.id === article.category)?.name || article.category}
                      </span>
                      <span className="text-xs text-gray-500">{formatDate(article.created_at)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">{article.title}</h3>
                    {article.excerpt && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        <i className="ri-eye-line mr-1"></i>{article.views || 0} vues
                      </span>
                      <span className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Lire la suite <i className="ri-arrow-right-line ml-1"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category.id
                    ? `bg-${category.color}-600 text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <i className={`${category.icon} mr-2`}></i>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'tous' ? 'Toutes les actualités' : 
               categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <span className="text-gray-600">
              {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''}
            </span>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-xl h-80 animate-pulse"></div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-news-line text-gray-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun article trouvé</h3>
              <p className="text-gray-600 mb-6">
                {selectedCategory === 'tous' 
                  ? 'Aucun article n\'a encore été publié. Les articles seront affichés ici une fois publiés depuis l\'administration.'
                  : 'Aucun article ne correspond à cette catégorie pour le moment.'
                }
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Link 
                  key={article.id} 
                  to={`/actualites/${article.id}`}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {article.image_url && (
                    <img 
                      src={article.image_url} 
                      alt={article.title}
                      className="w-full h-48 object-cover object-top"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-${getCategoryColor(article.category)}-100 text-${getCategoryColor(article.category)}-700`}>
                        {categories.find(c => c.id === article.category)?.name || article.category}
                      </span>
                      {article.featured && (
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                          <i className="ri-star-fill mr-1"></i>À la une
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">{article.title}</h3>
                    {article.excerpt && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span><i className="ri-user-line mr-1"></i>{article.author}</span>
                      <span><i className="ri-calendar-line mr-1"></i>{formatDate(article.created_at)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        <i className="ri-eye-line mr-1"></i>{article.views || 0} vues
                      </span>
                      <span className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Lire <i className="ri-arrow-right-line ml-1"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Restez Informé</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Recevez les dernières actualités de Richard Toll directement dans votre boîte mail.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-r-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
                S'abonner
              </button>
            </div>
            <p className="text-blue-100 text-sm mt-2">
              Pas de spam, désabonnement possible à tout moment.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <i className="ri-building-line text-white"></i>
                </div>
                <span className="text-xl font-bold" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</span>
              </div>
              <p className="text-gray-400 text-sm">
                La plateforme centrale de Richard Toll pour un développement économique durable et diversifié.
              </p>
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
              <h4 className="font-bold mb-4">Catégories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Emploi &amp; Carrières</li>
                <li>Agriculture &amp; Élevage</li>
                <li>Tourisme &amp; Culture</li>
                <li>Vie Communautaire</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p><i className="ri-map-pin-line mr-2"></i>Richard Toll, Sénégal</p>
                <p><i className="ri-phone-line mr-2"></i>+221 784 722 951</p>
                <p><i className="ri-mail-line mr-2"></i>contact@rt-nexus.sn</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 RT-Nexus. Tous droits réservés.</p>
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

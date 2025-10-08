
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les articles depuis Supabase
  const loadArticles = async () => {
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
        // Prendre les 3 articles les plus récents
        const recentArticles = data.articles
          .filter(article => article.status === 'active')
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 3);
        setArticles(recentArticles);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des articles:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Il y a 1 jour';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 14) return 'Il y a 1 semaine';
    return `Il y a ${Math.ceil(diffDays / 7)} semaines`;
  };

  const getCategoryName = (category) => {
    const names = {
      emploi: 'EMPLOI',
      agriculture: 'AGRICULTURE',
      tourisme: 'TOURISME',
      sport: 'SPORT',
      politique: 'POLITIQUE',
      education: 'FORMATION',
      sante: 'SANTÉ',
      culture: 'CULTURE',
      economie: 'ÉCONOMIE',
      general: 'GÉNÉRAL'
    };
    return names[category] || 'ACTUALITÉ';
  };

  const getCategoryColor = (category) => {
    const colors = {
      emploi: 'green',
      agriculture: 'blue',
      tourisme: 'orange',
      sport: 'red',
      politique: 'purple',
      education: 'yellow',
      sante: 'pink',
      culture: 'indigo',
      economie: 'teal',
      general: 'gray'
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
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <i className="ri-building-line text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</h1>
                <p className="text-xs text-gray-600">Richard Toll Nexus</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-gray-700 hover:text-blue-600 font-medium">Agriculture</Link>
              <Link to="/tourisme" className="text-gray-700 hover:text-blue-600 font-medium">Tourisme</Link>
              <Link to="/actualites" className="text-gray-700 hover:text-blue-600 font-medium">Actualités</Link>
            </nav>
            <button className="md:hidden p-2">
              <i className="ri-menu-line text-gray-700 text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-16 md:py-24">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{backgroundImage: `url('https://readdy.ai/api/search-image?query=Beautiful%20aerial%20view%20of%20Richard%20Toll%20Senegal%20with%20lush%20green%20agricultural%20fields%2C%20modern%20irrigation%20systems%2C%20and%20the%20Senegal%20River%20flowing%20through%20fertile%20farmlands%20under%20bright%20African%20sky%2C%20vibrant%20colors%2C%20professional%20photography%20style&width=1200&height=600&seq=hero-rt-nexus&orientation=landscape')`}}>
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Bienvenue sur <span className="text-green-600">RT-Nexus</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            La plateforme centrale de la zone nord pour l'emploi, l'agriculture et le tourisme. 
            Connectons notre région vers un avenir économique diversifié.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/emploi" className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">
              Trouver un Emploi
            </Link>
            <Link to="/agriculture" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
              Produits Agricoles
            </Link>
          </div>
        </div>
      </section>

      {/* Three Main Modules */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Module A: RT-JobLink */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <i className="ri-briefcase-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">RT-JobLink</h3>
              <p className="text-gray-700 mb-6 text-center">
                Plateforme d'emploi pour tous les secteurs de la zone nord. Trouvez des opportunités dans l'agriculture, l'industrie, les services et l'administration.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Emplois tous secteurs
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Opportunités locales
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Contact direct employeurs
                </li>
              </ul>
              <Link to="/emploi" className="block w-full bg-green-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">
                Accéder aux Emplois
              </Link>
            </div>

            {/* Module B: RT-AgriConnect */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <i className="ri-plant-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">RT-AgriConnect</h3>
              <p className="text-gray-700 mb-6 text-center">
                Commerce agricole local. Découvrez les produits de nos producteurs et connectez-vous directement.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-blue-600 mr-2"></i>
                  Riz et légumes locaux
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-blue-600 mr-2"></i>
                  Profils producteurs
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-blue-600 mr-2"></i>
                  Transport de récoltes
                </li>
              </ul>
              <Link to="/agriculture" className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
                Voir les Produits
              </Link>
            </div>

            {/* Module C: RT-Découverte */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-600 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <i className="ri-camera-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">RT-Découverte</h3>
              <p className="text-gray-700 mb-6 text-center">
                Tourisme et services locaux. Explorez notre patrimoine naturel et culturel unique.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-orange-600 mr-2"></i>
                  Guides ornithologiques
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-orange-600 mr-2"></i>
                  Hébergements locaux
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <i className="ri-check-line text-orange-600 mr-2"></i>
                  Écotourisme Djoudj
                </li>
              </ul>
              <Link to="/tourisme" className="block w-full bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap">
                Découvrir la Région
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Partenaires Institutionnels</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-school-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">ISEP Richard Toll</h3>
              <p className="text-gray-600 text-sm">Institut Supérieur d'Enseignement Professionnel</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-government-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Mairie de Richard Toll</h3>
              <p className="text-gray-600 text-sm">Collectivité territoriale</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-leaf-line text-orange-600 text-2xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Coopératives Locales</h3>
              <p className="text-gray-600 text-sm">Producteurs agricoles régionaux</p>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Actualités Communautaires</h2>
            <Link 
              to="/actualites" 
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 transition-colors"
            >
              <span>Voir les articles</span>
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-news-line text-gray-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun article publié</h3>
              <p className="text-gray-600">Les dernières actualités de Richard Toll apparaîtront ici.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Link 
                  key={article.id}
                  to={`/actualites/${article.id}`}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                >
                  {article.image_url ? (
                    <img 
                      src={article.image_url} 
                      alt={article.title} 
                      className="w-full h-48 object-cover object-top" 
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <i className="ri-news-line text-gray-400 text-3xl"></i>
                    </div>
                  )}
                  <div className="p-6">
                    <span className={`text-xs font-semibold text-${getCategoryColor(article.category)}-600`}>
                      {getCategoryName(article.category)}
                    </span>
                    <h3 className="font-bold text-gray-900 mb-2 mt-1 line-clamp-2">{article.title}</h3>
                    {article.excerpt && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{formatDate(article.created_at)}</span>
                      <span className="flex items-center space-x-1">
                        <i className="ri-eye-line"></i>
                        <span>{article.views || 0}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Rejoignez l'Écosystème RT-Nexus</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Que vous soyez employeur, producteur, guide touristique ou entrepreneur, 
            RT-Nexus vous connecte aux opportunités de la région.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/221784722951" target="_blank" rel="noopener noreferrer"
               className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-whatsapp-line mr-2"></i>
              Contactez-nous sur WhatsApp
            </a>
            <a href="tel:+221784722951"
               className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-400 transition-colors whitespace-nowrap">
              <i className="ri-phone-line mr-2"></i>
              Appelez-nous
            </a>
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
              <h4 className="font-bold mb-4">Partenaires</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>ISEP Richard Toll</li>
                <li>Mairie de Richard Toll</li>
                <li>Coopératives Agricoles</li>
                <li>Guides Touristiques</li>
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

      {/* Admin Access Button - Fixed Bottom Right */}
      <Link 
        to="/admin" 
        className="fixed bottom-6 right-6 w-14 h-14 bg-gray-900 hover:bg-gray-800 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 z-[9999] border-2 border-gray-700"
        title="Accès Administration"
      >
        <i className="ri-lock-fill text-xl"></i>
      </Link>
    </div>
  );
}

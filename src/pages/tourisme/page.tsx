
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Tourisme() {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [tourismServices, setTourismServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'tous', name: 'Tous les services', icon: 'ri-compass-line' },
    { id: 'hebergement', name: 'Hébergement', icon: 'ri-hotel-line' },
    { id: 'guide', name: 'Guides', icon: 'ri-user-star-line' },
    { id: 'site', name: 'Sites touristiques', icon: 'ri-camera-line' }
  ];

  // Charger les services touristiques depuis la base de données
  const loadTourismServices = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/tourism-management`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.services) {
        setTourismServices(data.services.filter(service => service.status === 'active'));
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTourismServices();
  }, []);

  const filteredServices = tourismServices.filter(service => 
    selectedCategory === 'tous' || service.type === selectedCategory
  );

  const featuredServices = tourismServices.filter(service => service.featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <i className="ri-building-line text-white"></i>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</h1>
                <p className="text-xs text-gray-600">RT-Découverte</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-gray-700 hover:text-blue-600 font-medium">Agriculture</Link>
              <Link to="/tourisme" className="text-blue-600 font-medium">Tourisme</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-yellow-50 py-16">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{backgroundImage: `url('https://readdy.ai/api/search-image?query=Beautiful%20natural%20landscape%20of%20Richard%20Toll%20Senegal%20with%20Senegal%20River%2C%20traditional%20boats%2C%20lush%20vegetation%2C%20birds%20flying%20over%20water%2C%20peaceful%20riverside%20scenery%2C%20golden%20hour%20lighting%2C%20tourism%20destination&width=1200&height=400&seq=hero-tourisme&orientation=landscape')`}}>
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Découvrez <span className="text-orange-600">RT-Découverte</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            <font dir="auto" style={{verticalAlign: 'inherit'}}>Explorez les merveilles naturelles et culturelles de notre zone. Du Parc du Djoudj aux sites historiques, découvrez notre patrimoine unique.</font>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors whitespace-nowrap">
              <i className="ri-map-pin-line mr-2"></i>Explorer les Sites
            </button>
            <button className="bg-white hover:bg-gray-50 text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-orange-600 transition-colors whitespace-nowrap">
              <i className="ri-phone-line mr-2"></i>Réserver un Guide
            </button>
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
                    ? 'bg-orange-600 text-white'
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

      {/* Featured Services */}
      {featuredServices.length > 0 && (
        <section className="py-12 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Services Vedettes</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <div key={service.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  {service.image_url && (
                    <img src={service.image_url} alt={service.name} className="w-full h-48 object-cover object-top" />
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{service.name}</h3>
                        <p className="text-sm text-gray-600">{service.category}</p>
                      </div>
                      {service.price && (
                        <div className="text-right">
                          <p className="text-xl font-bold text-orange-600">{service.price}</p>
                          <p className="text-xs text-gray-500">CFA/{service.unit}</p>
                        </div>
                      )}
                    </div>
                    {service.description && (
                      <p className="text-gray-700 text-sm mb-4">{service.description}</p>
                    )}
                    {service.whatsapp && (
                      <a
                        href={`https://wa.me/${service.whatsapp}?text=Bonjour, je souhaite en savoir plus sur ${service.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors block whitespace-nowrap"
                      >
                        <i className="ri-whatsapp-line mr-2"></i>Contacter
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <i className="ri-loader-4-line text-3xl text-gray-400 animate-spin"></i>
              <p className="text-gray-500 mt-4">Chargement des services...</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-camera-line text-gray-400 text-2xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Aucun service disponible</h4>
              <p className="text-gray-600 mb-6">
                Les services touristiques seront publiés ici dès qu'ils seront disponibles.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {selectedCategory === 'tous' ? 'Tous les Services' : 
                 selectedCategory === 'hebergement' ? 'Hébergements' :
                 selectedCategory === 'guide' ? 'Guides Professionnels' :
                 selectedCategory === 'transport' ? 'Services de Transport' :
                 'Sites Touristiques'}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <div key={service.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    {service.image_url && (
                      <img src={service.image_url} alt={service.name} className="w-full h-48 object-cover object-top" />
                    )}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 mb-1">{service.name}</h3>
                          <p className="text-sm text-gray-600">{service.category}</p>
                          <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-semibold ${
                            service.type === 'hebergement' ? 'bg-blue-100 text-blue-700' :
                            service.type === 'guide' ? 'bg-green-100 text-green-700' :
                            service.type === 'transport' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {service.type}
                          </span>
                        </div>
                        {service.price && (
                          <div className="text-right">
                            <p className="text-xl font-bold text-orange-600">{service.price}</p>
                            <p className="text-xs text-gray-500">CFA/{service.unit}</p>
                          </div>
                        )}
                      </div>

                      {service.rating && service.rating > 0 && (
                        <div className="flex items-center mb-3">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <i key={i} className={`ri-star-${i < Math.floor(service.rating) ? 'fill' : 'line'} text-sm`}></i>
                            ))}
                          </div>
                          <span className="text-sm text-gray-600 ml-2">({service.rating})</span>
                        </div>
                      )}

                      {service.description && (
                        <p className="text-gray-700 text-sm mb-4 line-clamp-3">{service.description}</p>
                      )}

                      {service.location && (
                        <p className="text-sm text-gray-500 mb-3">
                          <i className="ri-map-pin-line mr-1"></i>{service.location}
                        </p>
                      )}

                      {/* Affichage spécifique selon le type */}
                      {service.type === 'hebergement' && service.amenities && service.amenities.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-gray-600 mb-2">Équipements :</p>
                          <div className="flex flex-wrap gap-1">
                            {service.amenities.slice(0, 3).map((amenity, index) => (
                              <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                {amenity}
                              </span>
                            ))}
                            {service.amenities.length > 3 && (
                              <span className="text-xs text-gray-500">+{service.amenities.length - 3} autres</span>
                            )}
                          </div>
                        </div>
                      )}

                      {service.type === 'guide' && (
                        <>
                          {service.experience && (
                            <p className="text-sm text-gray-600 mb-2">
                              <i className="ri-time-line mr-1"></i>{service.experience} d'expérience
                            </p>
                          )}
                          {service.languages && service.languages.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-semibold text-gray-600 mb-1">Langues :</p>
                              <div className="flex flex-wrap gap-1">
                                {service.languages.slice(0, 3).map((language, index) => (
                                  <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                    {language}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}

                      {service.type === 'site' && (
                        <>
                          {service.best_time && (
                            <p className="text-sm text-gray-600 mb-2">
                              <i className="ri-calendar-line mr-1"></i>Meilleure période: {service.best_time}
                            </p>
                          )}
                          {service.highlights && service.highlights.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-semibold text-gray-600 mb-1">À voir :</p>
                              <div className="flex flex-wrap gap-1">
                                {service.highlights.slice(0, 2).map((highlight, index) => (
                                  <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                    {highlight}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}

                      <div className="flex gap-2">
                        <Link
                          to={`/tourisme/${service.id}`}
                          className="flex-1 bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap"
                        >
                          <i className="ri-eye-line mr-2"></i>Voir le service
                        </Link>
                        {service.phone && (
                          <a
                            href={`tel:${service.phone}`}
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
            </>
          )}
        </div>
      </section>

      {/* Tourism Tips */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Conseils pour Votre Visite</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-calendar-line text-blue-600 text-xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-3">Meilleure Période</h3>
              <p className="text-gray-700 text-sm">
                Novembre à avril pour l'observation des oiseaux migrateurs. 
                Climat plus frais et sec, idéal pour les activités extérieures.
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-camera-line text-green-600 text-xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-3">Équipement Recommandé</h3>
              <p className="text-gray-700 text-sm">
                Jumelles pour l'observation des oiseaux, appareil photo avec téléobjectif, 
                chapeau et crème solaire, chaussures de marche confortables.
              </p>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-map-pin-line text-orange-600 text-xl"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-3">Accès aux Sites</h3>
              <p className="text-gray-700 text-sm">
                Certains sites nécessitent un véhicule 4x4 ou une moto. 
                Nos guides locaux connaissent tous les accès et pistes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                  <i className="ri-building-line text-white"></i>
                </div>
                <span className="text-xl font-bold" style={{fontFamily: '"Pacifico", serif'}}>RT-Nexus</span>
              </Link>
              <p className="text-gray-400 text-sm">
                Découvrez les merveilles naturelles et culturelles de Richard Toll avec nos guides locaux experts.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Services Touristiques</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => setSelectedCategory('guide')} className="hover:text-white">Guides Professionnels</button></li>
                <li><button onClick={() => setSelectedCategory('hebergement')} className="hover:text-white">Hébergements</button></li>
                <li><button onClick={() => setSelectedCategory('transport')} className="hover:text-white">Transport Local</button></li>
                <li><button onClick={() => setSelectedCategory('site')} className="hover:text-white">Sites Touristiques</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Sites Incontournables</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Parc National du Djoudj</li>
                <li>Folie du Baron Roger</li>
                <li>Lac de Guiers</li>
                <li>Fleuve Sénégal</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p><i className="ri-map-pin-line mr-2"></i>Richard Toll, Sénégal</p>
                <p><i className="ri-phone-line mr-2"></i>+221 123 456 789</p>
                <p><i className="ri-mail-line mr-2"></i>tourisme@rt-nexus.sn</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 RT-Nexus Découverte. Tous droits réservés.</p>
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

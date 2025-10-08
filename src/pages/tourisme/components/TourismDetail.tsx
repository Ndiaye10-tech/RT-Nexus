
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface TourismService {
  id: number;
  name: string;
  type: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  location: string;
  image_url: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  rating: number;
  amenities: string[];
  specialties: string[];
  languages: string[];
  experience: string;
  highlights: string[];
  best_time: string;
  distance: string;
  featured: boolean;
  status: string;
  views: number;
  created_at: string;
}

export default function TourismDetail() {
  const { id } = useParams();
  const [service, setService] = useState<TourismService | null>(null);
  const [relatedServices, setRelatedServices] = useState<TourismService[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger le service depuis Supabase
  const loadService = async () => {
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
        const foundService = data.services.find(s => s.id === parseInt(id || '0'));
        if (foundService) {
          setService(foundService);
          
          // Services similaires (même type ou même catégorie, différents du service actuel)
          const related = data.services
            .filter(s => 
              (s.type === foundService.type || s.category === foundService.category) && 
              s.id !== foundService.id && 
              s.status === 'active'
            )
            .slice(0, 3);
          setRelatedServices(related);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement du service:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      loadService();
    }
  }, [id]);

  const getTypeIcon = (type: string) => {
    const icons = {
      hebergement: 'ri-hotel-line',
      guide: 'ri-user-star-line',
      site: 'ri-camera-line',
      transport: 'ri-car-line'
    };
    return icons[type] || 'ri-service-line';
  };

  const getTypeColor = (type: string) => {
    const colors = {
      hebergement: 'blue',
      guide: 'green',
      site: 'purple',
      transport: 'indigo'
    };
    return colors[type] || 'gray';
  };

  const getTypeName = (type: string) => {
    const names = {
      hebergement: 'Hébergement',
      guide: 'Guide Touristique',
      site: 'Site Touristique',
      transport: 'Transport'
    };
    return names[type] || type;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-4"></div>
              <div className="h-64 bg-gray-200 rounded mb-6"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-camera-line text-gray-400 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Service non trouvé</h1>
            <p className="text-gray-600 mb-6">Le service touristique que vous recherchez n'existe pas ou a été supprimé.</p>
            <Link to="/tourisme" className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap">
              Retour aux services
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
              <Link to="/tourisme" className="text-orange-600 font-medium">Tourisme</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-orange-600">Accueil</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to="/tourisme" className="text-gray-600 hover:text-orange-600">Tourisme</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900 font-medium">{getTypeName(service.type)}</span>
          </nav>
        </div>
      </div>

      {/* Service Detail */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Main Content */}
              <div className="lg:col-span-2">
                
                {/* Service Header */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                  {service.image_url && (
                    <img 
                      src={service.image_url} 
                      alt={service.name}
                      className="w-full h-64 md:h-80 object-cover object-top"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className={`px-3 py-1 text-sm font-semibold rounded-full bg-${getTypeColor(service.type)}-100 text-${getTypeColor(service.type)}-700`}>
                            <i className={`${getTypeIcon(service.type)} mr-1`}></i>
                            {getTypeName(service.type)}
                          </span>
                          {service.featured && (
                            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-yellow-100 text-yellow-700">
                              <i className="ri-star-fill mr-1"></i>Service vedette
                            </span>
                          )}
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{service.name}</h1>
                        <p className="text-gray-600 mb-3">{service.category}</p>
                        
                        {service.rating && service.rating > 0 && (
                          <div className="flex items-center mb-3">
                            <div className="flex text-yellow-400 mr-2">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className={`ri-star-${i < Math.floor(service.rating) ? 'fill' : 'line'} text-lg`}></i>
                              ))}
                            </div>
                            <span className="text-gray-600 font-medium">({service.rating}/5)</span>
                          </div>
                        )}
                      </div>
                      
                      {service.price && (
                        <div className="text-right">
                          <p className="text-3xl font-bold text-orange-600">{service.price}</p>
                          <p className="text-sm text-gray-500">CFA/{service.unit}</p>
                        </div>
                      )}
                    </div>

                    {service.location && (
                      <p className="text-gray-600 mb-4">
                        <i className="ri-map-pin-line mr-2 text-orange-600"></i>{service.location}
                      </p>
                    )}

                    {service.distance && (
                      <p className="text-gray-600 mb-4">
                        <i className="ri-road-map-line mr-2 text-orange-600"></i>Distance: {service.distance}
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{service.description}</p>
                  </div>
                </div>

                {/* Informations spécifiques selon le type */}
                {service.type === 'hebergement' && service.amenities && service.amenities.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Équipements et Services</h2>
                    <div className="grid md:grid-cols-2 gap-3">
                      {service.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <i className="ri-check-line text-green-600"></i>
                          <span className="text-gray-700">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.type === 'guide' && (
                  <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Profil du Guide</h2>
                    <div className="space-y-4">
                      {service.experience && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Expérience</h3>
                          <p className="text-gray-700">{service.experience}</p>
                        </div>
                      )}
                      
                      {service.languages && service.languages.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Langues parlées</h3>
                          <div className="flex flex-wrap gap-2">
                            {service.languages.map((language, index) => (
                              <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                {language}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.specialties && service.specialties.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Spécialités</h3>
                          <div className="grid md:grid-cols-2 gap-2">
                            {service.specialties.map((specialty, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <i className="ri-star-line text-orange-600"></i>
                                <span className="text-gray-700">{specialty}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {service.type === 'site' && (
                  <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Informations Pratiques</h2>
                    <div className="space-y-4">
                      {service.best_time && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Meilleure période de visite</h3>
                          <p className="text-gray-700">{service.best_time}</p>
                        </div>
                      )}
                      
                      {service.highlights && service.highlights.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Points d'intérêt</h3>
                          <div className="grid md:grid-cols-2 gap-2">
                            {service.highlights.map((highlight, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <i className="ri-camera-line text-purple-600"></i>
                                <span className="text-gray-700">{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Partage */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Partager ce service</h2>
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <i className="ri-facebook-fill"></i>
                      <span>Facebook</span>
                    </button>
                    <button className="flex items-center space-x-2 bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors">
                      <i className="ri-twitter-fill"></i>
                      <span>Twitter</span>
                    </button>
                    <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      <i className="ri-whatsapp-fill"></i>
                      <span>WhatsApp</span>
                    </button>
                    <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                      <i className="ri-link"></i>
                      <span>Copier le lien</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                
                {/* Contact Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6 sticky top-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Informations de Contact</h3>
                  
                  <div className="space-y-4">
                    {service.whatsapp && (
                      <a
                        href={`https://wa.me/${service.whatsapp}?text=Bonjour, je souhaite en savoir plus sur ${service.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-green-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap"
                      >
                        <i className="ri-whatsapp-line"></i>
                        <span>Contacter sur WhatsApp</span>
                      </a>
                    )}
                    
                    {service.phone && (
                      <a
                        href={`tel:${service.phone}`}
                        className="w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap"
                      >
                        <i className="ri-phone-line"></i>
                        <span>Appeler</span>
                      </a>
                    )}
                    
                    {service.email && (
                      <a
                        href={`mailto:${service.email}`}
                        className="w-full bg-gray-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap"
                      >
                        <i className="ri-mail-line"></i>
                        <span>Envoyer un email</span>
                      </a>
                    )}
                    
                    {service.website && (
                      <a
                        href={service.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap"
                      >
                        <i className="ri-external-link-line"></i>
                        <span>Site web</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>Vues</span>
                      <span className="font-medium">{service.views || 0}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Informations Rapides</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Type</span>
                      <span className="font-medium text-gray-900">{getTypeName(service.type)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Localisation</span>
                      <span className="font-medium text-gray-900">{service.location}</span>
                    </div>
                    {service.price && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Prix</span>
                        <span className="font-bold text-orange-600">{service.price} CFA/{service.unit}</span>
                      </div>
                    )}
                    {service.rating && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Note</span>
                        <div className="flex items-center space-x-1">
                          <span className="font-medium text-gray-900">{service.rating}/5</span>
                          <i className="ri-star-fill text-yellow-400"></i>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Similaires */}
      {relatedServices.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Services similaires</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedServices.map((relatedService) => (
                  <Link 
                    key={relatedService.id}
                    to={`/tourisme/${relatedService.id}`}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {relatedService.image_url && (
                      <img 
                        src={relatedService.image_url} 
                        alt={relatedService.name}
                        className="w-full h-40 object-cover object-top"
                      />
                    )}
                    <div className="p-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${getTypeColor(relatedService.type)}-100 text-${getTypeColor(relatedService.type)}-700 mb-2 inline-block`}>
                        {getTypeName(relatedService.type)}
                      </span>
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedService.name}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{relatedService.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        {relatedService.price && (
                          <span className="text-orange-600 font-bold">{relatedService.price} CFA</span>
                        )}
                        {relatedService.rating && (
                          <div className="flex items-center space-x-1">
                            <i className="ri-star-fill text-yellow-400 text-sm"></i>
                            <span className="text-sm text-gray-600">{relatedService.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Retour aux services */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <Link 
              to="/tourisme" 
              className="inline-flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Retour aux services touristiques</span>
            </Link>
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
                <li>Guides Professionnels</li>
                <li>Hébergements</li>
                <li>Transport Local</li>
                <li>Sites Touristiques</li>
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

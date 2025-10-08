
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Emploi() {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'tous', name: 'Tous les emplois', count: 0 },
    { id: 'agriculture', name: 'Agriculture & Élevage', count: 0 },
    { id: 'maintenance', name: 'Maintenance & Technique', count: 0 },
    { id: 'commerce', name: 'Commerce & Vente', count: 0 },
    { id: 'sante', name: 'Santé & Social', count: 0 },
    { id: 'education', name: 'Éducation & Formation', count: 0 },
    { id: 'transport', name: 'Transport & Logistique', count: 0 },
    { id: 'administration', name: 'Administration', count: 0 },
    { id: 'artisanat', name: 'Artisanat & Services', count: 0 }
  ];

  // Charger les offres d'emploi depuis Supabase
  const loadJobs = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/jobs-management`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      if (data.jobs) {
        // Filtrer seulement les offres actives pour l'affichage public
        const activeJobs = data.jobs.filter(job => job.status === 'active');
        setJobs(activeJobs);
        
        // Mettre à jour les compteurs des catégories
        categories.forEach(cat => {
          if (cat.id === 'tous') {
            cat.count = activeJobs.length;
          } else {
            cat.count = activeJobs.filter(job => job.category === cat.id).length;
          }
        });
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesCategory = selectedCategory === 'tous' || job.category === selectedCategory;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const jobDate = new Date(dateString);
    const diffInDays = Math.floor((now - jobDate) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Aujourd'hui";
    if (diffInDays === 1) return "Hier";
    if (diffInDays < 7) return `${diffInDays} jours`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} semaine${Math.floor(diffInDays / 7) > 1 ? 's' : ''}`;
    return `${Math.floor(diffInDays / 30)} mois`;
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : categoryId;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-600 text-white py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <i className="ri-building-line text-green-600 text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold" style={{ fontFamily: "Pacifico, serif" }}>RT-Nexus</h1>
              <p className="text-sm opacity-90">RT-JobLink</p>
            </div>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/emploi" className="text-white font-medium border-b-2 border-white pb-1">Emploi</Link>
            <Link to="/agriculture" className="text-green-100 hover:text-white font-medium">Agriculture</Link>
            <Link to="/tourisme" className="text-green-100 hover:text-white font-medium">Tourisme</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-green-700 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">RT-JobLink</h2>
          <p className="text-xl mb-8">Emploi et Opportunités à Richard Toll - Tous Secteurs</p>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un emploi, une entreprise, un secteur..."
                className="w-full px-4 py-3 pr-12 rounded-lg text-gray-800 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <i className="ri-search-line text-gray-400 text-xl"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Job Listings */}
          <div className="space-y-6">
            {loading ? (
              <div className="text-center py-12">
                <i className="ri-loader-4-line text-3xl text-gray-400 animate-spin"></i>
                <p className="text-gray-500 mt-4">Chargement des offres...</p>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-briefcase-line text-gray-400 text-2xl"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune offre d'emploi disponible pour le moment</h3>
                <p className="text-gray-600">Revenez bientôt pour découvrir de nouvelles opportunités</p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Link to={`/emploi/${job.id}`} className="text-xl font-bold text-gray-900 hover:text-green-600 transition-colors">
                          {job.title}
                        </Link>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {job.contract_type}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-gray-600 mb-3">
                        <span className="flex items-center">
                          <i className="ri-building-line mr-2"></i>
                          {job.company}
                        </span>
                        <span className="flex items-center">
                          <i className="ri-map-pin-line mr-2"></i>
                          {job.location}
                        </span>
                        {job.salary && (
                          <span className="flex items-center">
                            <i className="ri-money-dollar-circle-line mr-2"></i>
                            {job.salary}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <i className="ri-time-line mr-1"></i>
                          Publié le {new Date(job.created_at).toLocaleDateString('fr-FR')}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          {getCategoryName(job.category)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link
                      to={`/emploi/${job.id}`}
                      className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap"
                    >
                      <i className="ri-eye-line mr-2"></i>Voir l'offre
                    </Link>
                    {job.whatsapp && (
                      <a
                        href={`https://wa.me/${job.whatsapp}?text=Bonjour, je suis intéressé par le poste de ${job.title} chez ${job.company}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-green-600 text-white text-center py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
                      >
                        <i className="ri-whatsapp-line mr-2"></i>Postuler via WhatsApp
                      </a>
                    )}
                    {job.email && (
                      <a
                        href={`mailto:${job.email}?subject=Candidature pour le poste de ${job.title}&body=Bonjour,%0D%0A%0D%0AJe suis intéressé(e) par le poste de ${job.title} chez ${job.company}.%0D%0A%0D%0ACordialement`}
                        className="flex-1 bg-blue-600 text-white text-center py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        <i className="ri-mail-line mr-2"></i>Postuler par Email
                      </a>
                    )}
                    {job.phone && (
                      <a
                        href={`tel:+${job.phone}`}
                        className="bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                        title="Appeler"
                      >
                        <i className="ri-phone-line"></i>
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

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
                Plateforme d'emploi de Richard Toll. Connectons les talents locaux aux opportunités professionnelles.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Secteurs d'Emploi</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Agriculture & Élevage</li>
                <li>Maintenance & Technique</li>
                <li>Commerce & Vente</li>
                <li>Santé & Social</li>
                <li>Éducation & Formation</li>
                <li>Transport & Logistique</li>
                <li>Administration</li>
                <li>Artisanat & Services</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Services RT-Nexus</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/emploi" className="hover:text-white">RT-JobLink</Link></li>
                <li><Link to="/agriculture" className="hover:text-white">RT-AgriConnect</Link></li>
                <li><Link to="/tourisme" className="hover:text-white">RT-Découverte</Link></li>
                <li><Link to="/" className="hover:text-white">Accueil</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p><i className="ri-map-pin-line mr-2"></i>Richard Toll, Sénégal</p>
                <p><i className="ri-phone-line mr-2"></i>+221 123 456 789</p>
                <p><i className="ri-mail-line mr-2"></i>emploi@rt-nexus.sn</p>
                <div className="flex space-x-3 mt-4">
                  <a href="https://wa.me/221123456789" target="_blank" rel="noopener noreferrer" 
                     className="text-gray-400 hover:text-green-400">
                    <i className="ri-whatsapp-line text-xl"></i>
                  </a>
                  <a href="tel:+221123456789" className="text-gray-400 hover:text-blue-400">
                    <i className="ri-phone-line text-xl"></i>
                  </a>
                  <a href="mailto:emploi@rt-nexus.sn" className="text-gray-400 hover:text-red-400">
                    <i className="ri-mail-line text-xl"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 RT-Nexus JobLink. Tous droits réservés.</p>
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
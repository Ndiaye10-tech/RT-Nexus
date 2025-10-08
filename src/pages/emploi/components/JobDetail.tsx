
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string;
  benefits: string;
  contact_phone: string;
  contact_email: string;
  contact_whatsapp: string;
  created_at: string;
  expires_at: string;
  status: string;
  category: string;
  experience_level: string;
  education_level: string;
}

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [relatedJobs, setRelatedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger l'offre depuis Supabase
  const loadJob = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/jobs-management`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.jobs) {
        const foundJob = data.jobs.find(j => j.id === parseInt(id || '0'));
        if (foundJob) {
          setJob(foundJob);
          
          // Offres similaires (même catégorie ou même entreprise, différentes de l'offre actuelle)
          const related = data.jobs
            .filter(j => (j.category === foundJob.category || j.company === foundJob.company) && j.id !== foundJob.id && j.status === 'active')
            .slice(0, 3);
          setRelatedJobs(related);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'offre:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      loadJob();
    }
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date();
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'temps-plein': 'green',
      'temps-partiel': 'blue',
      'stage': 'orange',
      'freelance': 'purple',
      'contrat': 'teal'
    };
    return colors[type] || 'gray';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      'agriculture': 'ri-plant-line',
      'tourisme': 'ri-camera-line',
      'commerce': 'ri-store-line',
      'education': 'ri-book-line',
      'sante': 'ri-heart-pulse-line',
      'transport': 'ri-truck-line',
      'technologie': 'ri-computer-line',
      'artisanat': 'ri-hammer-line',
      'restauration': 'ri-restaurant-line',
      'construction': 'ri-building-line'
    };
    return icons[category] || 'ri-briefcase-line';
  };

  const handleApply = (method: string, contact: string) => {
    if (method === 'whatsapp') {
      const message = `Bonjour, je suis intéressé(e) par l'offre d'emploi "${job?.title}" chez ${job?.company}. Pouvez-vous me donner plus d'informations ?`;
      window.open(`https://wa.me/${contact.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    } else if (method === 'email') {
      const subject = `Candidature pour ${job?.title} - ${job?.company}`;
      const body = `Bonjour,\n\nJe me permets de vous contacter concernant l'offre d'emploi "${job?.title}" publiée sur RT-Nexus.\n\nJe suis très intéressé(e) par ce poste et souhaiterais vous faire parvenir ma candidature.\n\nCordialement`;
      window.open(`mailto:${contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
    } else if (method === 'phone') {
      window.open(`tel:${contact}`, '_blank');
    }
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

  if (!job) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-briefcase-line text-gray-400 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Offre non trouvée</h1>
            <p className="text-gray-600 mb-6">L'offre d'emploi que vous recherchez n'existe pas ou a été supprimée.</p>
            <Link to="/emploi" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">
              Retour aux offres
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
              <Link to="/emploi" className="text-green-600 font-medium">Emploi</Link>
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

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-green-600">Accueil</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to="/emploi" className="text-gray-600 hover:text-green-600">Emploi</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900 font-medium">{job.title}</span>
          </nav>
        </div>
      </div>

      {/* Job Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Job Header */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full bg-${getTypeColor(job.type)}-100 text-${getTypeColor(job.type)}-700`}>
                      {job.type}
                    </span>
                    <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-700">
                      <i className={`${getCategoryIcon(job.category)} mr-1`}></i>
                      {job.category}
                    </span>
                    {isExpired(job.expires_at) && (
                      <span className="px-3 py-1 text-sm font-semibold rounded-full bg-red-100 text-red-700">
                        Expirée
                      </span>
                    )}
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {job.title}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                    <div className="flex items-center">
                      <i className="ri-building-line mr-2 text-green-600"></i>
                      <span className="font-semibold">{job.company}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-map-pin-line mr-2 text-green-600"></i>
                      <span>{job.location}</span>
                    </div>
                    {job.salary && (
                      <div className="flex items-center">
                        <i className="ri-money-dollar-circle-line mr-2 text-green-600"></i>
                        <span>{job.salary}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span><i className="ri-calendar-line mr-1"></i>Publié le {formatDate(job.created_at)}</span>
                    <span><i className="ri-time-line mr-1"></i>Expire le {formatDate(job.expires_at)}</span>
                    {job.experience_level && (
                      <span><i className="ri-user-star-line mr-1"></i>{job.experience_level}</span>
                    )}
                    {job.education_level && (
                      <span><i className="ri-graduation-cap-line mr-1"></i>{job.education_level}</span>
                    )}
                  </div>
                </div>

                {/* Apply Buttons */}
                {!isExpired(job.expires_at) && (
                  <div className="mt-6 lg:mt-0 lg:ml-8">
                    <div className="space-y-3">
                      {job.contact_whatsapp && (
                        <button
                          onClick={() => handleApply('whatsapp', job.contact_whatsapp)}
                          className="w-full lg:w-auto bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center whitespace-nowrap"
                        >
                          <i className="ri-whatsapp-fill mr-2"></i>
                          Postuler via WhatsApp
                        </button>
                      )}
                      {job.contact_email && (
                        <button
                          onClick={() => handleApply('email', job.contact_email)}
                          className="w-full lg:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center whitespace-nowrap"
                        >
                          <i className="ri-mail-fill mr-2"></i>
                          Postuler par Email
                        </button>
                      )}
                      {job.contact_phone && (
                        <button
                          onClick={() => handleApply('phone', job.contact_phone)}
                          className="w-full lg:w-auto bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center whitespace-nowrap"
                        >
                          <i className="ri-phone-fill mr-2"></i>
                          Appeler
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Job Details */}
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Description */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <i className="ri-file-text-line mr-2 text-green-600"></i>
                    Description du poste
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {job.description}
                    </p>
                  </div>
                </div>

                {/* Requirements */}
                {job.requirements && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <i className="ri-checkbox-line mr-2 text-green-600"></i>
                      Exigences et qualifications
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {job.requirements}
                      </p>
                    </div>
                  </div>
                )}

                {/* Benefits */}
                {job.benefits && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <i className="ri-gift-line mr-2 text-green-600"></i>
                      Avantages et bénéfices
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {job.benefits}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                
                {/* Company Info */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Informations sur l'entreprise</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <i className="ri-building-line mr-3 text-green-600"></i>
                      <span className="font-semibold">{job.company}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-map-pin-line mr-3 text-green-600"></i>
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>

                {/* Job Details */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Détails du poste</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type de contrat:</span>
                      <span className="font-semibold">{job.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Catégorie:</span>
                      <span className="font-semibold">{job.category}</span>
                    </div>
                    {job.salary && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Salaire:</span>
                        <span className="font-semibold">{job.salary}</span>
                      </div>
                    )}
                    {job.experience_level && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Expérience:</span>
                        <span className="font-semibold">{job.experience_level}</span>
                      </div>
                    )}
                    {job.education_level && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Formation:</span>
                        <span className="font-semibold">{job.education_level}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Contact</h3>
                  <div className="space-y-3">
                    {job.contact_phone && (
                      <div className="flex items-center">
                        <i className="ri-phone-line mr-3 text-green-600"></i>
                        <span>{job.contact_phone}</span>
                      </div>
                    )}
                    {job.contact_email && (
                      <div className="flex items-center">
                        <i className="ri-mail-line mr-3 text-green-600"></i>
                        <span className="break-all">{job.contact_email}</span>
                      </div>
                    )}
                    {job.contact_whatsapp && (
                      <div className="flex items-center">
                        <i className="ri-whatsapp-line mr-3 text-green-600"></i>
                        <span>{job.contact_whatsapp}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Share */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Partager cette offre</h3>
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <i className="ri-facebook-fill"></i>
                    </button>
                    <button className="flex-1 bg-blue-400 text-white p-2 rounded-lg hover:bg-blue-500 transition-colors">
                      <i className="ri-twitter-fill"></i>
                    </button>
                    <button className="flex-1 bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors">
                      <i className="ri-whatsapp-fill"></i>
                    </button>
                    <button className="flex-1 bg-gray-600 text-white p-2 rounded-lg hover:bg-gray-700 transition-colors">
                      <i className="ri-link"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Jobs */}
      {relatedJobs.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Offres similaires</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedJobs.map((relatedJob) => (
                  <Link 
                    key={relatedJob.id}
                    to={`/emploi/${relatedJob.id}`}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${getTypeColor(relatedJob.type)}-100 text-${getTypeColor(relatedJob.type)}-700`}>
                        {relatedJob.type}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedJob.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{relatedJob.company}</p>
                    <p className="text-gray-500 text-sm mb-3">{relatedJob.location}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{formatDate(relatedJob.created_at)}</span>
                      <span className="text-green-600 font-medium">Voir l'offre</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Jobs */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link 
              to="/emploi" 
              className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Retour aux offres d'emploi</span>
            </Link>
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

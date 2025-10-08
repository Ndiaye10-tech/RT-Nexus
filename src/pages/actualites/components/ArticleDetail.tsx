
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  author: string;
  created_at: string;
  featured: boolean;
  views: number;
  status: string;
}

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger l'article depuis Supabase
  const loadArticle = async () => {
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
        const foundArticle = data.articles.find(a => a.id === parseInt(id || '0'));
        if (foundArticle) {
          setArticle(foundArticle);
          
          // Articles liés (même catégorie, différents de l'article actuel)
          const related = data.articles
            .filter(a => a.category === foundArticle.category && a.id !== foundArticle.id && a.status === 'active')
            .slice(0, 3);
          setRelatedArticles(related);

          // Incrémenter les vues (optionnel - vous pouvez implémenter cela côté serveur)
          // incrementViews(foundArticle.id);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'article:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      loadArticle();
    }
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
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

  const getCategoryName = (category: string) => {
    const names = {
      emploi: 'Emploi',
      agriculture: 'Agriculture',
      tourisme: 'Tourisme',
      sport: 'Sport',
      politique: 'Politique',
      education: 'Éducation',
      sante: 'Santé',
      culture: 'Culture',
      economie: 'Économie',
      general: 'Général'
    };
    return names[category] || category;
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

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-file-text-line text-gray-400 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Article non trouvé</h1>
            <p className="text-gray-600 mb-6">L'article que vous recherchez n'existe pas ou a été supprimé.</p>
            <Link to="/actualites" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
              Retour aux actualités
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
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-gray-700 hover:text-blue-600 font-medium">Agriculture</Link>
              <Link to="/tourisme" className="text-gray-700 hover:text-blue-600 font-medium">Tourisme</Link>
              <Link to="/actualites" className="text-blue-600 font-medium">Actualités</Link>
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
            <Link to="/" className="text-gray-600 hover:text-blue-600">Accueil</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to="/actualites" className="text-gray-600 hover:text-blue-600">Actualités</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900 font-medium">{getCategoryName(article.category)}</span>
          </nav>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Article Header */}
            <header className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full bg-${getCategoryColor(article.category)}-100 text-${getCategoryColor(article.category)}-700`}>
                  {getCategoryName(article.category)}
                </span>
                {article.featured && (
                  <span className="px-3 py-1 text-sm font-semibold rounded-full bg-yellow-100 text-yellow-700">
                    <i className="ri-star-fill mr-1"></i>À la une
                  </span>
                )}
                <span className="text-sm text-gray-500">
                  <i className="ri-eye-line mr-1"></i>{article.views || 0} vues
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {article.title}
              </h1>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                <div className="flex items-center space-x-4">
                  <span><i className="ri-user-line mr-1"></i>{article.author}</span>
                  <span><i className="ri-calendar-line mr-1"></i>{formatDate(article.created_at)}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="text-gray-600 hover:text-blue-600 transition-colors">
                    <i className="ri-share-line mr-1"></i>Partager
                  </button>
                  <button className="text-gray-600 hover:text-red-600 transition-colors">
                    <i className="ri-heart-line mr-1"></i>J'aime
                  </button>
                </div>
              </div>
              
              {article.excerpt && (
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {article.excerpt}
                </p>
              )}
            </header>

            {/* Featured Image */}
            {article.image_url && (
              <div className="mb-8">
                <img 
                  src={article.image_url} 
                  alt={article.title}
                  className="w-full h-64 md:h-96 object-cover object-top rounded-xl"
                />
              </div>
            )}

            {/* Article Body */}
            <div className="prose prose-lg max-w-none mb-8">
              <div 
                className="text-gray-800 leading-relaxed whitespace-pre-wrap"
                style={{ lineHeight: '1.8' }}
              >
                {article.content}
              </div>
            </div>

            {/* Social Share */}
            <div className="border-t border-gray-200 pt-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Partager cet article</h3>
              <div className="flex space-x-4">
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
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Articles similaires</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedArticles.map((relatedArticle) => (
                  <Link 
                    key={relatedArticle.id}
                    to={`/actualites/${relatedArticle.id}`}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    {relatedArticle.image_url && (
                      <img 
                        src={relatedArticle.image_url} 
                        alt={relatedArticle.title}
                        className="w-full h-40 object-cover object-top"
                      />
                    )}
                    <div className="p-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${getCategoryColor(relatedArticle.category)}-100 text-${getCategoryColor(relatedArticle.category)}-700 mb-2 inline-block`}>
                        {getCategoryName(relatedArticle.category)}
                      </span>
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedArticle.title}</h3>
                      {relatedArticle.excerpt && (
                        <p className="text-gray-600 text-sm line-clamp-2">{relatedArticle.excerpt}</p>
                      )}
                      <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                        <span>{formatDate(relatedArticle.created_at).split(' ')[0]}</span>
                        <span><i className="ri-eye-line mr-1"></i>{relatedArticle.views || 0}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Articles */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link 
              to="/actualites" 
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Retour aux actualités</span>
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
                <li>Emploi & Carrières</li>
                <li>Agriculture & Élevage</li>
                <li>Tourisme & Culture</li>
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

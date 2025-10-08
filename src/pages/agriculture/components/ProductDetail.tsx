
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  producer: string;
  price: number;
  unit: string;
  quantity: number;
  season: string;
  category: string;
  description: string;
  image_url: string;
  phone: string;
  whatsapp: string;
  certification: string;
  location: string;
  created_at: string;
  updated_at: string;
  status: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger le produit depuis Supabase
  const loadProduct = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/products-management`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.products) {
        const foundProduct = data.products.find(p => p.id === parseInt(id || '0'));
        if (foundProduct) {
          setProduct(foundProduct);
          
          // Produits similaires (même catégorie ou même producteur, différents du produit actuel)
          const related = data.products
            .filter(p => (p.category === foundProduct.category || p.producer === foundProduct.producer) && p.id !== foundProduct.id && p.status === 'active')
            .slice(0, 3);
          setRelatedProducts(related);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement du produit:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      loadProduct();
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

  const getCategoryIcon = (category: string) => {
    const icons = {
      'riz': 'ri-seedling-line',
      'legumes': 'ri-leaf-line',
      'fruits': 'ri-apple-line',
      'cereales': 'ri-wheat-line',
      'tubercules': 'ri-plant-line',
      'epices': 'ri-flask-line'
    };
    return icons[category] || 'ri-plant-line';
  };

  const handleContact = (method: string, contact: string) => {
    if (method === 'whatsapp') {
      const message = `Bonjour, je suis intéressé(e) par votre produit "${product?.name}" de ${product?.producer}. Pouvez-vous me donner plus d'informations ?`;
      window.open(`https://wa.me/${contact.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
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

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-plant-line text-gray-400 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h1>
            <p className="text-gray-600 mb-6">Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
            <Link to="/agriculture" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">
              Retour aux produits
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
                <p className="text-xs text-gray-600">AgriConnect</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Accueil</Link>
              <Link to="/emploi" className="text-gray-700 hover:text-blue-600 font-medium">Emploi</Link>
              <Link to="/agriculture" className="text-green-600 font-medium">Agriculture</Link>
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
            <Link to="/agriculture" className="text-gray-600 hover:text-green-600">Agriculture</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Product Header */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-700">
                      <i className={`${getCategoryIcon(product.category)} mr-1`}></i>
                      {product.category}
                    </span>
                    {product.certification && (
                      <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-700">
                        {product.certification}
                      </span>
                    )}
                    {product.season && (
                      <span className="px-3 py-1 text-sm font-semibold rounded-full bg-orange-100 text-orange-700">
                        {product.season}
                      </span>
                    )}
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {product.name}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                    <div className="flex items-center">
                      <i className="ri-user-line mr-2 text-green-600"></i>
                      <span className="font-semibold">{product.producer}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-map-pin-line mr-2 text-green-600"></i>
                      <span>{product.location}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-money-dollar-circle-line mr-2 text-green-600"></i>
                      <span className="text-2xl font-bold text-green-600">{product.price} CFA/{product.unit}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span><i className="ri-stack-line mr-1"></i>{product.quantity} {product.unit} disponibles</span>
                    <span><i className="ri-calendar-line mr-1"></i>Ajouté le {formatDate(product.created_at)}</span>
                    {product.updated_at !== product.created_at && (
                      <span><i className="ri-refresh-line mr-1"></i>Mis à jour le {formatDate(product.updated_at)}</span>
                    )}
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="mt-6 lg:mt-0 lg:ml-8">
                  <div className="space-y-3">
                    {product.whatsapp && (
                      <button
                        onClick={() => handleContact('whatsapp', product.whatsapp)}
                        className="w-full lg:w-auto bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center whitespace-nowrap"
                      >
                        <i className="ri-whatsapp-fill mr-2"></i>
                        Commander via WhatsApp
                      </button>
                    )}
                    {product.phone && (
                      <button
                        onClick={() => handleContact('phone', product.phone)}
                        className="w-full lg:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center whitespace-nowrap"
                      >
                        <i className="ri-phone-fill mr-2"></i>
                        Appeler
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Product Image */}
                {product.image_url && (
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      className="w-full h-64 md:h-80 object-cover object-top"
                    />
                  </div>
                )}

                {/* Description */}
                {product.description && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <i className="ri-file-text-line mr-2 text-green-600"></i>
                      Description du produit
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {product.description}
                      </p>
                    </div>
                  </div>
                )}

                {/* Product Features */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <i className="ri-checkbox-line mr-2 text-green-600"></i>
                    Caractéristiques
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <i className="ri-seedling-line text-green-600"></i>
                      <div>
                        <span className="text-sm text-gray-600">Catégorie</span>
                        <p className="font-semibold text-gray-900 capitalize">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <i className="ri-stack-line text-green-600"></i>
                      <div>
                        <span className="text-sm text-gray-600">Quantité disponible</span>
                        <p className="font-semibold text-gray-900">{product.quantity} {product.unit}</p>
                      </div>
                    </div>
                    {product.season && (
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <i className="ri-sun-line text-green-600"></i>
                        <div>
                          <span className="text-sm text-gray-600">Saison</span>
                          <p className="font-semibold text-gray-900">{product.season}</p>
                        </div>
                      </div>
                    )}
                    {product.certification && (
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <i className="ri-award-line text-green-600"></i>
                        <div>
                          <span className="text-sm text-gray-600">Certification</span>
                          <p className="font-semibold text-gray-900">{product.certification}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                
                {/* Producer Info */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Informations sur le producteur</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <i className="ri-user-line mr-3 text-green-600"></i>
                      <span className="font-semibold">{product.producer}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-map-pin-line mr-3 text-green-600"></i>
                      <span>{product.location}</span>
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Détails du produit</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prix unitaire:</span>
                      <span className="font-semibold text-green-600">{product.price} CFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Unité de vente:</span>
                      <span className="font-semibold">{product.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Stock disponible:</span>
                      <span className="font-semibold">{product.quantity} {product.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Catégorie:</span>
                      <span className="font-semibold capitalize">{product.category}</span>
                    </div>
                    {product.season && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Saison:</span>
                        <span className="font-semibold">{product.season}</span>
                      </div>
                    )}
                    {product.certification && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Certification:</span>
                        <span className="font-semibold">{product.certification}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Contact</h3>
                  <div className="space-y-3">
                    {product.phone && (
                      <div className="flex items-center">
                        <i className="ri-phone-line mr-3 text-green-600"></i>
                        <span>{product.phone}</span>
                      </div>
                    )}
                    {product.whatsapp && (
                      <div className="flex items-center">
                        <i className="ri-whatsapp-line mr-3 text-green-600"></i>
                        <span>{product.whatsapp}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Share */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Partager ce produit</h3>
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

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Produits similaires</h2>
              <div className="grid md:grid-cols-3 gap-6" data-product-shop>
                {relatedProducts.map((relatedProduct) => (
                  <Link 
                    key={relatedProduct.id}
                    to={`/agriculture/${relatedProduct.id}`}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {relatedProduct.image_url ? (
                      <img 
                        src={relatedProduct.image_url} 
                        alt={relatedProduct.name}
                        className="w-full h-32 object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-32 bg-gray-200 flex items-center justify-center">
                        <i className="ri-image-line text-gray-400 text-2xl"></i>
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedProduct.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{relatedProduct.producer}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-green-600 font-bold">{relatedProduct.price} CFA/{relatedProduct.unit}</span>
                        <span className="text-green-600 font-medium text-sm">Voir le produit</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Products */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link 
              to="/agriculture" 
              className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Retour aux produits agricoles</span>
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
                Connectons les producteurs et acheteurs de Richard Toll pour un commerce agricole durable.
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
                <li>Riz &amp; Céréales</li>
                <li>Légumes &amp; Fruits</li>
                <li>Produits Bio</li>
                <li>Épices &amp; Condiments</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p><i className="ri-map-pin-line mr-2"></i>Richard Toll, Sénégal</p>
                <p><i className="ri-phone-line mr-2"></i>+221 784 722 951</p>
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

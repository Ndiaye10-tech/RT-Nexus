
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthGuard from '../../components/feature/AuthGuard';
import CloudinaryUpload from '../../components/base/CloudinaryUpload';

function AdminContent() {
  const [activeTab, setActiveTab] = useState('jobs');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingArticle, setEditingArticle] = useState(null);
  const [editingTourism, setEditingTourism] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [products, setProducts] = useState([]);
  const [articles, setArticles] = useState([]);
  const [tourismServices, setTourismServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [articleToDelete, setArticleToDelete] = useState(null);
  const [tourismToDelete, setTourismToDelete] = useState(null);

  // Formulaire pour les offres d'emploi
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: 'Richard Toll',
    contract_type: 'CDI',
    salary: '',
    category: 'maintenance',
    description: '',
    phone: '',
    whatsapp: '',
    email: ''
  });

  // Formulaire pour les produits agricoles
  const [productForm, setProductForm] = useState({
    name: '',
    producer: '',
    price: '',
    unit: 'kg',
    quantity: '',
    season: '',
    category: 'riz',
    description: '',
    image_url: '',
    phone: '',
    whatsapp: '',
    certification: '',
    location: 'Richard Toll'
  });

  // Formulaire pour les articles
  const [articleForm, setArticleForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: 'general',
    image_url: '',
    author: 'Admin RT',
    featured: false
  });

  // Formulaire pour les services touristiques
  const [tourismForm, setTourismForm] = useState({
    name: '',
    type: 'hebergement',
    category: '',
    description: '',
    price: '',
    unit: 'nuit',
    location: 'Richard Toll',
    locality: '',
    image_url: '',
    phone: '',
    whatsapp: '',
    email: '',
    website: '',
    rating: '',
    amenities: '',
    specialties: '',
    languages: '',
    experience: '',
    highlights: '',
    best_time: '',
    distance: '',
    featured: false
  });

  // Charger les données au montage du composant
  useEffect(() => {
    loadJobs();
    loadProducts();
    loadArticles();
    loadTourismServices();
  }, []);

  // Charger les services touristiques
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
        setTourismServices(data.services);
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      setMessage('Erreur lors du chargement des services touristiques');
    }
    setLoading(false);
  };

  // Charger les articles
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
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      setMessage('Erreur lors du chargement des articles');
    }
    setLoading(false);
  };

  // Charger les offres d'emploi
  const loadJobs = async () => {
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
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      setMessage('Erreur lors du chargement des offres');
    }
    setLoading(false);
  };

  // Charger les produits agricoles
  const loadProducts = async () => {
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
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      setMessage('Erreur lors du chargement des produits');
    }
    setLoading(false);
  };

  // Créer ou modifier un service touristique
  const handleSubmitTourism = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Préparer les données avec les tableaux
      const formData = {
        ...tourismForm,
        amenities: tourismForm.amenities ? tourismForm.amenities.split(',').map(item => item.trim()).filter(item => item) : [],
        specialties: tourismForm.specialties ? tourismForm.specialties.split(',').map(item => item.trim()).filter(item => item) : [],
        languages: tourismForm.languages ? tourismForm.languages.split(',').map(item => item.trim()).filter(item => item) : [],
        highlights: tourismForm.highlights ? tourismForm.highlights.split(',').map(item => item.trim()).filter(item => item) : [],
        locality: tourismForm.locality || ''
      };

      console.log('Données envoyées pour le service touristique:', formData);

      const url = editingTourism
        ? `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/tourism-management?id=${editingTourism.id}`
        : `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/tourism-management`;

      const method = editingTourism ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log('Réponse du serveur:', data);

      if (response.ok) {
        setMessage(data.message || 'Service créé avec succès');
        setShowAddForm(false);
        setEditingTourism(null);
        setTourismForm({
          name: '',
          type: 'hebergement',
          category: '',
          description: '',
          price: '',
          unit: 'nuit',
          location: 'Richard Toll',
          locality: '',
          image_url: '',
          phone: '',
          whatsapp: '',
          email: '',
          website: '',
          rating: '',
          amenities: '',
          specialties: '',
          languages: '',
          experience: '',
          highlights: '',
          best_time: '',
          distance: '',
          featured: false
        });
        loadTourismServices();
      } else {
        console.error('Erreur lors de la création:', data);
        setMessage('Erreur: ' + (data.error || 'Erreur inconnue lors de la création du service'));
      }
    } catch (error) {
      console.error('Erreur réseau:', error);
      setMessage('Erreur de connexion lors de la sauvegarde');
    }
    setLoading(false);
  };

  // Créer ou modifier une offre
  const handleSubmitJob = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingJob
        ? `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/jobs-management?id=${editingJob.id}`
        : `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/jobs-management`;

      const method = editingJob ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(jobForm)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setShowAddForm(false);
        setEditingJob(null);
        setJobForm({
          title: '',
          company: '',
          location: 'Richard Toll',
          contract_type: 'CDI',
          salary: '',
          category: 'maintenance',
          description: '',
          phone: '',
          whatsapp: '',
          email: ''
        });
        loadJobs();
      } else {
        setMessage('Erreur: ' + data.error);
      }
    } catch (error) {
      setMessage('Erreur lors de la sauvegarde');
    }
    setLoading(false);
  };

  // Créer ou modifier un produit
  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingProduct
        ? `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/products-management?id=${editingProduct.id}`
        : `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/products-management`;

      const method = editingProduct ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productForm)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setShowAddForm(false);
        setEditingProduct(null);
        setProductForm({
          name: '',
          producer: '',
          price: '',
          unit: 'kg',
          quantity: '',
          season: '',
          category: 'riz',
          description: '',
          image_url: '',
          phone: '',
          whatsapp: '',
          certification: '',
          location: 'Richard Toll'
        });
        loadProducts();
      } else {
        setMessage('Erreur: ' + data.error);
      }
    } catch (error) {
      setMessage('Erreur de connexion lors de la sauvegarde');
    }
    setLoading(false);
  };

  // Créer ou modifier un article
  const handleSubmitArticle = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingArticle
        ? `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/articles-management?id=${editingArticle.id}`
        : `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/articles-management`;

      const method = editingArticle ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(articleForm)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setShowAddForm(false);
        setEditingArticle(null);
        setArticleForm({
          title: '',
          content: '',
          excerpt: '',
          category: 'general',
          image_url: '',
          author: 'Admin RT',
          featured: false
        });
        loadArticles();
      } else {
        setMessage('Erreur: ' + data.error);
      }
    } catch (error) {
      setMessage('Erreur lors de la sauvegarde');
    }
    setLoading(false);
  };

  // Demander confirmation de suppression
  const requestDeleteJob = (job) => {
    setJobToDelete(job);
    setProductToDelete(null);
    setArticleToDelete(null);
    setTourismToDelete(null);
    setShowDeleteConfirm(true);
  };

  const requestDeleteProduct = (product) => {
    setProductToDelete(product);
    setJobToDelete(null);
    setArticleToDelete(null);
    setTourismToDelete(null);
    setShowDeleteConfirm(true);
  };

  const requestDeleteArticle = (article) => {
    setArticleToDelete(article);
    setJobToDelete(null);
    setProductToDelete(null);
    setTourismToDelete(null);
    setShowDeleteConfirm(true);
  };

  const requestDeleteTourism = (service) => {
    setTourismToDelete(service);
    setJobToDelete(null);
    setProductToDelete(null);
    setArticleToDelete(null);
    setShowDeleteConfirm(true);
  };

  // Confirmer la suppression
  const confirmDelete = async () => {
    if (jobToDelete) {
      await confirmDeleteJob();
    } else if (productToDelete) {
      await confirmDeleteProduct();
    } else if (articleToDelete) {
      await confirmDeleteArticle();
    } else if (tourismToDelete) {
      await confirmDeleteTourism();
    }
  };

  const confirmDeleteJob = async () => {
    if (!jobToDelete) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/jobs-management?id=${jobToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobToDelete.id));
        setMessage('Offre supprimée avec succès');
      } else {
        setMessage(`Erreur lors de la suppression: ${data.error || 'Erreur inconnue'}`);
      }
    } catch (error) {
      setMessage('Erreur de connexion lors de la suppression');
    }

    setLoading(false);
    setShowDeleteConfirm(false);
    setJobToDelete(null);
  };

  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/products-management?id=${productToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setProducts((prevProducts) => prevProducts.filter((p) => p.id !== productToDelete.id));
        setMessage('Produit supprimé avec succès');
      } else {
        setMessage(`Erreur lors de la suppression: ${data.error || 'Erreur inconnue'}`);
      }
    } catch (error) {
      setMessage('Erreur de connexion lors de la suppression');
    }

    setLoading(false);
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  const confirmDeleteArticle = async () => {
    if (!articleToDelete) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/articles-management?id=${articleToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setArticles((prevArticles) => prevArticles.filter((a) => a.id !== articleToDelete.id));
        setMessage('Article supprimé avec succès');
      } else {
        setMessage(`Erreur lors de la suppression: ${data.error || 'Erreur inconnue'}`);
      }
    } catch (error) {
      setMessage('Erreur de connexion lors de la suppression');
    }

    setLoading(false);
    setShowDeleteConfirm(false);
    setArticleToDelete(null);
  };

  const confirmDeleteTourism = async () => {
    if (!tourismToDelete) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/tourism-management?id=${tourismToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTourismServices((prevServices) => prevServices.filter((s) => s.id !== tourismToDelete.id));
        setMessage('Service supprimé avec succès');
      } else {
        setMessage(`Erreur lors de la suppression: ${data.error || 'Erreur inconnue'}`);
      }
    } catch (error) {
      setMessage('Erreur de connexion lors de la suppression');
    }

    setLoading(false);
    setShowDeleteConfirm(false);
    setTourismToDelete(null);
  };

  // Annuler la suppression
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setJobToDelete(null);
    setProductToDelete(null);
    setArticleToDelete(null);
    setTourismToDelete(null);
  };

  // Modifier une offre
  const handleEditJob = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      company: job.company,
      location: job.location,
      contract_type: job.contract_type,
      salary: job.salary || '',
      category: job.category,
      description: job.description,
      phone: job.phone || '',
      whatsapp: job.whatsapp || '',
      email: job.email || ''
    });
    setShowAddForm(true);
  };

  // Modifier un produit
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      producer: product.producer,
      price: product.price.toString(),
      unit: product.unit,
      quantity: product.quantity.toString(),
      season: product.season || '',
      category: product.category,
      description: product.description || '',
      image_url: product.image_url || '',
      phone: product.phone || '',
      whatsapp: product.whatsapp || '',
      certification: product.certification || '',
      location: product.location
    });
    setShowAddForm(true);
  };

  // Modifier un article
  const handleEditArticle = (article) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt || '',
      category: article.category,
      image_url: article.image_url || '',
      author: article.author,
      featured: article.featured || false
    });
    setShowAddForm(true);
  };

  // Modifier un service touristique
  const handleEditTourism = (service) => {
    setEditingTourism(service);
    setTourismForm({
      name: service.name,
      type: service.type,
      category: service.category || '',
      description: service.description || '',
      price: service.price ? service.price.toString() : '',
      unit: service.unit || 'nuit',
      location: service.location,
      locality: service.locality || '',
      image_url: service.image_url || '',
      phone: service.phone || '',
      whatsapp: service.whatsapp || '',
      email: service.email || '',
      website: service.website || '',
      rating: service.rating ? service.rating.toString() : '',
      amenities: service.amenities ? service.amenities.join(', ') : '',
      specialties: service.specialties ? service.specialties.join(', ') : '',
      languages: service.languages ? service.languages.join(', ') : '',
      experience: service.experience || '',
      highlights: service.highlight ? service.highlight.join(', ') : '',
      best_time: service.best_time || '',
      distance: service.distance || '',
      featured: service.featured || false
    });
    setShowAddForm(true);
  };

  const stats = {
    emploi: {
      total: jobs.length,
      actives: jobs.filter((j) => j.status === 'active').length,
      expirees: jobs.filter((j) => j.status === 'inactive').length
    },
    agriculture: {
      total: products.length,
      actives: products.filter((p) => p.status === 'active').length,
      expirees: products.filter((p) => p.status === 'inactive').length
    },
    actualites: {
      total: articles.length,
      actives: articles.filter((a) => a.status === 'active').length,
      expirees: articles.filter((a) => a.status === 'inactive').length
    },
    tourisme: {
      total: tourismServices.length,
      actives: tourismServices.filter((s) => s.status === 'active').length,
      expirees: tourismServices.filter((s) => s.status === 'inactive').length
    }
  };

  // Composants de gestion des données
  const JobsManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Gestion des Offres d'Emploi</h3>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingJob(null);
            setEditingProduct(null);
            setEditingArticle(null);
            setEditingTourism(null);
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>Nouvelle Offre
        </button>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-briefcase-line text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune offre d'emploi</h3>
          <p className="text-gray-600 mb-4">Commencez par créer votre première offre d'emploi</p>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingJob(null);
              setEditingProduct(null);
              setEditingArticle(null);
              setEditingTourism(null);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
          >
            <i className="ri-add-line mr-2"></i>Créer une offre
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{job.title}</h4>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {job.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">
                    <i className="ri-building-line mr-1"></i>
                    {job.company} • {job.location}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>
                      <i className="ri-file-text-line mr-1"></i>
                      {job.contract_type}
                    </span>
                    {job.salary && (
                      <span>
                        <i className="ri-money-dollar-circle-line mr-1"></i>
                        {job.salary}
                      </span>
                    )}
                    <span>
                      <i className="ri-calendar-line mr-1"></i>
                      {new Date(job.created_at).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditJob(job)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => requestDeleteJob(job)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const ProductsManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Gestion des Produits Agricoles</h3>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingJob(null);
            setEditingProduct(null);
            setEditingArticle(null);
            setEditingTourism(null);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>Nouveau Produit
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-plant-line text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit agricole</h3>
          <p className="text-gray-600 mb-4">Commencez par ajouter votre premier produit</p>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingJob(null);
              setEditingProduct(null);
              setEditingArticle(null);
              setEditingTourism(null);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
          >
            <i className="ri-add-line mr-2"></i>Ajouter un produit
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {product.image_url && (
                    <img src={product.image_url} alt={product.name} className="w-16 h-16 object-cover object-top rounded-lg" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{product.name}</h4>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          product.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {product.status === 'active' ? 'Disponible' : 'Épuisé'}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">
                      <i className="ri-user-line mr-1"></i>
                      {product.producer}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        <i className="ri-money-dollar-circle-line mr-1"></i>
                        {product.price} CFA/{product.unit}
                      </span>
                      <span>
                        <i className="ri-stack-line mr-1"></i>
                        {product.quantity} {product.unit}
                      </span>
                      <span>
                        <i className="ri-calendar-line mr-1"></i>
                        {new Date(product.created_at).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => requestDeleteProduct(product)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const TourismManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Gestion des Services Touristiques</h3>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingJob(null);
            setEditingProduct(null);
            setEditingArticle(null);
            setEditingTourism(null);
          }}
          className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>Nouveau Service
        </button>
      </div>

      {tourismServices.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-camera-line text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun service touristique</h3>
          <p className="text-gray-600 mb-4">Commencez par ajouter votre premier service</p>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingJob(null);
              setEditingProduct(null);
              setEditingArticle(null);
              setEditingTourism(null);
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
          >
            <i className="ri-add-line mr-2"></i>Ajouter un service
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {tourismServices.map((service) => (
            <div key={service.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {service.image_url && (
                    <img src={service.image_url} alt={service.name} className="w-16 h-16 object-cover object-top rounded-lg" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{service.name}</h4>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          service.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {service.status === 'active' ? 'Actif' : 'Inactif'}
                      </span>
                      {service.featured && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700">
                          Vedette
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">
                      <i className="ri-map-pin-line mr-1"></i>
                      {service.type} • {service.location}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      {service.price && (
                        <span>
                          <i className="ri-money-dollar-circle-line mr-1"></i>
                          {service.price} CFA/{service.unit}
                        </span>
                      )}
                      {service.rating && (
                        <span>
                          <i className="ri-star-line mr-1"></i>
                          {service.rating}/5
                        </span>
                      )}
                      <span>
                        <i className="ri-calendar-line mr-1"></i>
                        {new Date(service.created_at).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditTourism(service)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => requestDeleteTourism(service)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const ArticlesManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Gestion des Articles</h3>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingJob(null);
            setEditingProduct(null);
            setEditingArticle(null);
            setEditingTourism(null);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>Nouvel Article
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-article-line text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun article</h3>
          <p className="text-gray-600 mb-4">Commencez par créer votre premier article</p>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingJob(null);
              setEditingProduct(null);
              setEditingArticle(null);
              setEditingTourism(null);
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
          >
            <i className="ri-add-line mr-2"></i>Créer un article
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {articles.map((article) => (
            <div key={article.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {article.image_url && (
                    <img src={article.image_url} alt={article.title} className="w-16 h-16 object-cover object-top rounded-lg" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{article.title}</h4>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          article.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {article.status === 'active' ? 'Publié' : 'Brouillon'}
                      </span>
                      {article.featured && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                          À la Une
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">
                      <i className="ri-user-line mr-1"></i>
                      {article.author}
                    </p>
                    {article.excerpt && (
                      <p className="text-gray-500 text-sm mb-2 line-clamp-2">{article.excerpt}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        article.category === 'emploi' ? 'bg-green-100 text-green-700' :
                        article.category === 'agriculture' ? 'bg-blue-100 text-blue-700' :
                        article.category === 'tourisme' ? 'bg-orange-100 text-orange-700' :
                        article.category === 'sport' ? 'bg-red-100 text-red-700' :
                        article.category === 'politique' ? 'bg-indigo-100 text-indigo-700' :
                        article.category === 'education' ? 'bg-yellow-100 text-yellow-700' :
                        article.category === 'sante' ? 'bg-pink-100 text-pink-700' :
                        article.category === 'culture' ? 'bg-purple-100 text-purple-700' :
                        article.category === 'economie' ? 'bg-teal-100 text-teal-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {article.category === 'emploi' ? 'Emploi' :
                         article.category === 'agriculture' ? 'Agriculture' :
                         article.category === 'tourisme' ? 'Tourisme' :
                         article.category === 'sport' ? 'Sport' :
                         article.category === 'politique' ? 'Politique' :
                         article.category === 'education' ? 'Éducation' :
                         article.category === 'sante' ? 'Santé' :
                         article.category === 'culture' ? 'Culture' :
                         article.category === 'economie' ? 'Économie' :
                         'Général'}
                      </span>
                      <span>
                        <i className="ri-eye-line mr-1"></i>
                        {article.views} vues
                      </span>
                      <span>
                        <i className="ri-calendar-line mr-1"></i>
                        {new Date(article.created_at).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditArticle(article)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => requestDeleteArticle(article)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-indigo-600 hover:text-indigo-700">
                <i className="ri-arrow-left-line text-xl"></i>
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Administration RT-Nexus</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Connecté en tant qu'administrateur</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Message de feedback */}
        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <i className="ri-check-line text-green-600 mr-2"></i>
              <span className="text-green-700">{message}</span>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-briefcase-line text-green-600 text-xl"></i>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                +3 cette semaine
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.emploi.total}</h3>
            <p className="text-gray-600 text-sm">Offres d'emploi</p>
            <div className="mt-2 text-xs text-gray-500">
              {stats.emploi.actives} actives • {stats.emploi.expirees} expirées
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-plant-line text-blue-600 text-xl"></i>
              </div>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                +5 cette semaine
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.agriculture.total}</h3>
            <p className="text-gray-600 text-sm">Produits agricoles</p>
            <div className="mt-2 text-xs text-gray-500">
              {stats.agriculture.actives} disponibles • {stats.agriculture.expirees} épuisés
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-article-line text-purple-600 text-xl"></i>
              </div>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-semibold">
                +2 cette semaine
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.actualites.total}</h3>
            <p className="text-gray-600 text-sm">Articles publiés</p>
            <div className="mt-2 text-xs text-gray-500">
              {stats.actualites.actives} publiés • {stats.actualites.expirees} brouillons
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <i className="ri-camera-line text-orange-600 text-xl"></i>
              </div>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-semibold">
                +1 cette semaine
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.tourisme.total}</h3>
            <p className="text-gray-600 text-sm">Services touristiques</p>
            <div className="mt-2 text-xs text-gray-500">
              {stats.tourisme.actives} actifs • {stats.tourisme.expirees} inactifs
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Actions Rapides</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <button
              onClick={() => {
                setActiveTab('jobs');
                setShowAddForm(true);
                setEditingJob(null);
                setEditingProduct(null);
                setEditingArticle(null);
                setEditingTourism(null);
              }}
              className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <i className="ri-add-line text-white"></i>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Nouvelle Offre</h3>
                <p className="text-sm text-gray-600">Publier un emploi</p>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('products');
                setShowAddForm(true);
                setEditingJob(null);
                setEditingProduct(null);
                setEditingArticle(null);
                setEditingTourism(null);
              }}
              className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="ri-add-line text-white"></i>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Nouveau Produit</h3>
                <p className="text-sm text-gray-600">Ajouter un produit</p>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('articles');
                setShowAddForm(true);
                setEditingJob(null);
                setEditingProduct(null);
                setEditingArticle(null);
                setEditingTourism(null);
              }}
              className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <i className="ri-add-line text-white"></i>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Nouvel Article</h3>
                <p className="text-sm text-gray-600">Écrire un article</p>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('tourism');
                setShowAddForm(true);
                setEditingJob(null);
                setEditingProduct(null);
                setEditingArticle(null);
                setEditingTourism(null);
              }}
              className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
            >
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <i className="ri-add-line text-white"></i>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Nouveau Service</h3>
                <p className="text-sm text-gray-600">Ajouter un service</p>
              </div>
            </button>
          </div>
        </div>

        {/* Formulaires d'ajout/modification */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingJob
                      ? "Modifier l'offre"
                      : editingProduct
                      ? 'Modifier le produit'
                      : editingArticle
                      ? "Modifier l'article"
                      : editingTourism
                      ? 'Modifier le service'
                      : activeTab === 'jobs'
                      ? "Nouvelle offre d'emploi"
                      : activeTab === 'products'
                      ? 'Nouveau produit agricole'
                      : activeTab === 'articles'
                      ? 'Nouvel article'
                      : 'Nouveau service touristique'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingJob(null);
                      setEditingProduct(null);
                      setEditingArticle(null);
                      setEditingTourism(null);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                {/* Formulaire Offre d'Emploi */}
                {(activeTab === 'jobs' || editingJob) && (
                  <form onSubmit={handleSubmitJob} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre du poste *</label>
                      <input
                        type="text"
                        value={jobForm.title}
                        onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                        placeholder="Ex: Technicien de maintenance"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Entreprise *</label>
                        <input
                          type="text"
                          value={jobForm.company}
                          onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          required
                          placeholder="Nom de l'entreprise"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Localisation</label>
                        <input
                          type="text"
                          value={jobForm.location}
                          onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Richard Toll"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type de contrat</label>
                        <select
                          value={jobForm.contract_type}
                          onChange={(e) => setJobForm({ ...jobForm, contract_type: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-8"
                        >
                          <option value="CDI">CDI</option>
                          <option value="CDD">CDD</option>
                          <option value="Stage">Stage</option>
                          <option value="Freelance">Freelance</option>
                          <option value="Temps partiel">Temps partiel</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                        <select
                          value={jobForm.category}
                          onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-8"
                        >
                          <option value="maintenance">Maintenance</option>
                          <option value="agriculture">Agriculture</option>
                          <option value="administration">Administration</option>
                          <option value="commerce">Commerce</option>
                          <option value="education">Éducation</option>
                          <option value="sante">Santé</option>
                          <option value="transport">Transport</option>
                          <option value="construction">Construction</option>
                          <option value="informatique">Informatique</option>
                          <option value="autre">Autre</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Salaire (optionnel)</label>
                      <input
                        type="text"
                        value={jobForm.salary}
                        onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 150 000 - 200 000 CFA"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description du poste *</label>
                      <textarea
                        value={jobForm.description}
                        onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                        placeholder="Décrivez les missions, compétences requises, profil recherché..."
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                        <input
                          type="tel"
                          value={jobForm.phone}
                          onChange={(e) => setJobForm({ ...jobForm, phone: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                        <input
                          type="tel"
                          value={jobForm.whatsapp}
                          onChange={(e) => setJobForm({ ...jobForm, whatsapp: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={jobForm.email}
                          onChange={(e) => setJobForm({ ...jobForm, email: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="contact@entreprise.com"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false);
                          setEditingJob(null);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
                      >
                        {loading ? 'Enregistrement...' : editingJob ? 'Modifier' : 'Créer'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Formulaire Produit Agricole */}
                {(activeTab === 'products' || editingProduct) && (
                  <form onSubmit={handleSubmitProduct} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit *</label>
                      <input
                        type="text"
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                        placeholder="Ex: Riz de qualité supérieure"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Producteur *</label>
                        <input
                          type="text"
                          value={productForm.producer}
                          onChange={(e) => setProductForm({ ...productForm, producer: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                          placeholder="Nom du producteur"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Localisation</label>
                        <input
                          type="text"
                          value={productForm.location}
                          onChange={(e) => setProductForm({ ...productForm, location: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Richard Toll"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Prix *</label>
                        <input
                          type="number"
                          value={productForm.price}
                          onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                          placeholder="Prix"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unité</label>
                        <select
                          value={productForm.unit}
                          onChange={(e) => setProductForm({ ...productForm, unit: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8"
                        >
                          <option value="kg">kg</option>
                          <option value="tonne">tonne</option>
                          <option value="sac">sac</option>
                          <option value="litre">litre</option>
                          <option value="pièce">pièce</option>
                          <option value="botte">botte</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantité *</label>
                        <input
                          type="number"
                          value={productForm.quantity}
                          onChange={(e) => setProductForm({ ...productForm, quantity: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                          placeholder="Quantité"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8"
                        >
                          <option value="riz">Riz</option>
                          <option value="legumes">Légumes</option>
                          <option value="fruits">Fruits</option>
                          <option value="cereales">Céréales</option>
                          <option value="tubercules">Tubercules</option>
                          <option value="epices">Épices</option>
                          <option value="autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Saison</label>
                        <input
                          type="text"
                          value={productForm.season}
                          onChange={(e) => setProductForm({ ...productForm, season: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Ex: Saison sèche, Hivernage"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Décrivez le produit, sa qualité, ses caractéristiques..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Certification</label>
                      <input
                        type="text"
                        value={productForm.certification}
                        onChange={(e) => setProductForm({ ...productForm, certification: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Ex: Bio, Label qualité"
                      />
                    </div>

                    <div className="block text-sm font-medium text-gray-700 mb-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image du produit</label>
                      <CloudinaryUpload
                        onUpload={(url) => setProductForm({ ...productForm, image_url: url })}
                        currentImage={productForm.image_url}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                        <input
                          type="tel"
                          value={productForm.phone}
                          onChange={(e) => setProductForm({ ...productForm, phone: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                        <input
                          type="tel"
                          value={productForm.whatsapp}
                          onChange={(e) => setProductForm({ ...productForm, whatsapp: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false);
                          setEditingProduct(null);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
                      >
                        {loading ? 'Enregistrement...' : editingProduct ? 'Modifier' : 'Ajouter'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Formulaire Service Touristique */}
                {(activeTab === 'tourism' || editingTourism) && (
                  <form onSubmit={handleSubmitTourism} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom du service *</label>
                      <input
                        type="text"
                        value={tourismForm.name}
                        onChange={(e) => setTourismForm({ ...tourismForm, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        required
                        placeholder="Ex: Hôtel du Fleuve"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type de service</label>
                        <select
                          value={tourismForm.type}
                          onChange={(e) => setTourismForm({ ...tourismForm, type: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent pr-8"
                        >
                          <option value="hebergement">Hébergement</option>
                          <option value="transport">Transport</option>
                          <option value="guide">Guide touristique</option>
                          <option value="activite">Activité</option>
                          <option value="site">Site touristique</option>
                          <option value="autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                        <input
                          type="text"
                          value={tourismForm.category}
                          onChange={(e) => setTourismForm({ ...tourismForm, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder={
                            tourismForm.type === 'hebergement' ? 'Ex: 3 étoiles, Auberge' :
                            tourismForm.type === 'guide' ? 'Ex: Guide nature, Guide culturel' :
                            tourismForm.type === 'site' ? 'Ex: Historique, Naturel' :
                            'Ex: Catégorie du service'
                          }
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ville/Zone</label>
                        <input
                          type="text"
                          value={tourismForm.location}
                          onChange={(e) => setTourismForm({ ...tourismForm, location: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Richard Toll"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Localité/Quartier</label>
                        <input
                          type="text"
                          value={tourismForm.locality}
                          onChange={(e) => setTourismForm({ ...tourismForm, locality: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Ex: Centre-ville, Quartier Résidentiel, Bord du fleuve"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Prix</label>
                        <input
                          type="number"
                          value={tourismForm.price}
                          onChange={(e) => setTourismForm({ ...tourismForm, price: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Prix"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unité</label>
                        <select
                          value={tourismForm.unit}
                          onChange={(e) => setTourismForm({ ...tourismForm, unit: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent pr-8"
                        >
                          {tourismForm.type === 'hebergement' && (
                            <>
                              <option value="nuit">nuit</option>
                              <option value="semaine">semaine</option>
                              <option value="mois">mois</option>
                            </>
                          )}
                          {tourismForm.type === 'guide' && (
                            <>
                              <option value="jour">jour</option>
                              <option value="demi-journée">demi-journée</option>
                              <option value="visite">visite</option>
                              <option value="groupe">groupe</option>
                            </>
                          )}
                          {tourismForm.type === 'transport' && (
                            <>
                              <option value="trajet">trajet</option>
                              <option value="jour">jour</option>
                              <option value="km">km</option>
                            </>
                          )}
                          {tourismForm.type === 'site' && (
                            <>
                              <option value="entrée">entrée</option>
                              <option value="visite">visite</option>
                              <option value="personne">personne</option>
                            </>
                          )}
                          {(tourismForm.type === 'activite' || tourismForm.type === 'autre') && (
                            <>
                              <option value="personne">personne</option>
                              <option value="groupe">groupe</option>
                              <option value="jour">jour</option>
                              <option value="visite">visite</option>
                            </>
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Note (sur 5)</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          step="0.1"
                          value={tourismForm.rating}
                          onChange={(e) => setTourismForm({ ...tourismForm, rating: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="4.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                      <textarea
                        value={tourismForm.description}
                        onChange={(e) => setTourismForm({ ...tourismForm, description: e.target.value })}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        required
                        placeholder={
                          tourismForm.type === 'hebergement' ? "Décrivez l'hébergement, les chambres, les services..." :
                          tourismForm.type === 'guide' ? "Décrivez votre expérience, vos spécialités, vos circuits..." :
                          tourismForm.type === 'site' ? "Décrivez le site, son histoire, ce qu'on peut y voir..." :
                          "Décrivez le service, les prestations offertes..."
                        }
                      />
                    </div>

                    {/* Champs spécifiques pour Hébergement */}
                    {tourismForm.type === 'hebergement' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Équipements/Services (séparés par des virgules)</label>
                        <input
                          type="text"
                          value={tourismForm.amenities}
                          onChange={(e) => setTourismForm({ ...tourismForm, amenities: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="WiFi, Climatisation, Piscine, Restaurant, Parking, Room Service"
                        />
                      </div>
                    )}

                    {/* Champs spécifiques pour Guide */}
                    {tourismForm.type === 'guide' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Expérience</label>
                          <input
                            type="text"
                            value={tourismForm.experience}
                            onChange={(e) => setTourismForm({ ...tourismForm, experience: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Ex: 10 ans d'expérience, Guide certifié"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Langues parlées (séparées par des virgules)</label>
                          <input
                            type="text"
                            value={tourismForm.languages}
                            onChange={(e) => setTourismForm({ ...tourismForm, languages: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Français, Wolof, Anglais, Pulaar"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Spécialités/Circuits (séparées par des virgules)</label>
                          <input
                            type="text"
                            value={tourismForm.specialties}
                            onChange={(e) => setTourismForm({ ...tourismForm, specialties: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Parc du Djoudj, Observation oiseaux, Histoire locale, Pêche traditionnelle"
                          />
                        </div>
                      </>
                    )}

                    {/* Champs spécifiques pour Site touristique */}
                    {tourismForm.type === 'site' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Meilleure période de visite</label>
                          <input
                            type="text"
                            value={tourismForm.best_time}
                            onChange={(e) => setTourismForm({ ...tourismForm, best_time: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Ex: Novembre à avril, Saison sèche"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Points d'intérêt (séparés par des virgules)</label>
                          <input
                            type="text"
                            value={tourismForm.highlights}
                            onChange={(e) => setTourismForm({ ...tourismForm, highlights: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Oiseaux migrateurs, Architecture coloniale, Paysages naturels"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Distance depuis Richard Toll</label>
                          <input
                            type="text"
                            value={tourismForm.distance}
                            onChange={(e) => setTourismForm({ ...tourismForm, distance: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            placeholder="Ex: 60 km, 1h30 de route"
                          />
                        </div>
                      </>
                    )}

                    {/* Champs spécifiques pour Transport */}
                    {tourismForm.type === 'transport' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Services de transport (séparés par des virgules)</label>
                        <input
                          type="text"
                          value={tourismForm.amenities}
                          onChange={(e) => setTourismForm({ ...tourismForm, amenities: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Climatisation, WiFi, Bagages inclus, Transfert aéroport"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image du service</label>
                      <CloudinaryUpload
                        onUpload={(url) => setTourismForm({ ...tourismForm, image_url: url })}
                        currentImage={tourismForm.image_url}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                        <input
                          type="tel"
                          value={tourismForm.phone}
                          onChange={(e) => setTourismForm({ ...tourismForm, phone: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                        <input
                          type="tel"
                          value={tourismForm.whatsapp}
                          onChange={(e) => setTourismForm({ ...tourismForm, whatsapp: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="+221 XX XXX XX XX"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={tourismForm.email}
                          onChange={(e) => setTourismForm({ ...tourismForm, email: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="contact@exemple.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Site web</label>
                        <input
                          type="url"
                          value={tourismForm.website}
                          onChange={(e) => setTourismForm({ ...tourismForm, website: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="https://www.exemple.com"
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="featured-tourism"
                        checked={tourismForm.featured}
                        onChange={(e) => setTourismForm({ ...tourismForm, featured: e.target.checked })}
                        className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <label htmlFor="featured-tourism" className="text-sm font-medium text-gray-700">
                        Service à la une
                      </label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false);
                          setEditingTourism(null);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
                      >
                        {loading ? 'Enregistrement...' : editingTourism ? 'Modifier' : 'Ajouter'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Formulaire Article */}
                {(activeTab === 'articles' || editingArticle) && (
                  <form onSubmit={handleSubmitArticle} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre de l'article *</label>
                      <input
                        type="text"
                        value={articleForm.title}
                        onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                        placeholder="Ex: Nouvelle initiative agricole à Richard Toll"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                        <select
                          value={articleForm.category}
                          onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-8"
                        >
                          <option value="general">Général</option>
                          <option value="emploi">Emploi</option>
                          <option value="agriculture">Agriculture</option>
                          <option value="tourisme">Tourisme</option>
                          <option value="sport">Sport</option>
                          <option value="politique">Politique</option>
                          <option value="education">Éducation</option>
                          <option value="sante">Santé</option>
                          <option value="culture">Culture</option>
                          <option value="economie">Économie</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Auteur</label>
                        <input
                          type="text"
                          value={articleForm.author}
                          onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-5
                          focus:border-transparent"
                          placeholder="Nom de l'auteur"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Résumé/Extrait</label>
                      <textarea
                        value={articleForm.excerpt}
                        onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Bref résumé de l'article (optionnel)"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contenu de l'article *</label>
                      <textarea
                        value={articleForm.content}
                        onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                        rows={8}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                        placeholder="Rédigez le contenu complet de votre article..."
                      />
                    </div>

                    <div className="block text-sm font-medium text-gray-700 mb-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image de l'article</label>
                      <CloudinaryUpload
                        onUpload={(url) => setArticleForm({ ...articleForm, image_url: url })}
                        currentImage={articleForm.image_url}
                      />
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="featured-article"
                        checked={articleForm.featured}
                        onChange={(e) => setArticleForm({ ...articleForm, featured: e.target.checked })}
                        className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                      />
                      <label htmlFor="featured-article" className="text-sm font-medium text-gray-700">
                        Article à la une
                      </label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false);
                          setEditingArticle(null);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
                      >
                        {loading ? 'Enregistrement...' : editingArticle ? 'Modifier' : 'Publier'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Modal de confirmation de suppression */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                    <i className="ri-delete-bin-line text-red-600 mr-2"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Confirmer la suppression</h3>
                    <p className="text-gray-600 text-sm">Cette action est irréversible</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-6">
                  Êtes-vous sûr de vouloir supprimer{' '}
                  {jobToDelete && `l'offre "${jobToDelete.title}"`}
                  {productToDelete && `le produit "${productToDelete.name}"`}
                  {articleToDelete && `l'article "${articleToDelete.title}"`}
                  {tourismToDelete && `le service "${tourismToDelete.name}"`}
                  {' '}?
                </p>

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={cancelDelete}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                    disabled={loading}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={confirmDelete}
                    disabled={loading}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
                  >
                    {loading ? 'Suppression...' : 'Supprimer'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'jobs' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-briefcase-line mr-2"></i>Emplois
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'products' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-plant-line mr-2"></i>Produits
            </button>
            <button
              onClick={() => setActiveTab('articles')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'articles' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-article-line mr-2"></i>Articles
            </button>
            <button
              onClick={() => setActiveTab('tourism')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'tourism' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-camera-line mr-2"></i>Tourisme
            </button>
          </div>
          <div className="p-6">
            {activeTab === 'jobs' && <JobsManagement />}
            {activeTab === 'products' && <ProductsManagement />}
            {activeTab === 'articles' && <ArticlesManagement />}
            {activeTab === 'tourism' && <TourismManagement />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AuthGuard>
      <AdminContent />
    </AuthGuard>
  );
}

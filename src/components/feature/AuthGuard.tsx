
import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const token = localStorage.getItem('rt_admin_token');
    const expiry = localStorage.getItem('rt_admin_expiry');
    
    if (token && expiry) {
      const now = new Date().getTime();
      if (now < parseInt(expiry)) {
        setIsAuthenticated(true);
      } else {
        // Token expiré
        localStorage.removeItem('rt_admin_token');
        localStorage.removeItem('rt_admin_expiry');
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Appel à l'API Supabase Edge Function avec les variables d'environnement
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/admin-auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Authentification réussie
        const expiry = new Date().getTime() + (24 * 60 * 60 * 1000); // 24h
        
        localStorage.setItem('rt_admin_token', data.token);
        localStorage.setItem('rt_admin_expiry', expiry.toString());
        
        setIsAuthenticated(true);
        setShowLogin(false);
      } else {
        setError(data.error || 'Identifiants incorrects');
      }
    } catch (error) {
      setError('Erreur de connexion. Vérifiez votre connexion internet.');
    }
    
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('rt_admin_token');
    localStorage.removeItem('rt_admin_expiry');
    setIsAuthenticated(false);
    setShowLogin(false);
  };

  // Chargement initial
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-loader-4-line text-indigo-600 text-2xl animate-spin"></i>
          </div>
          <p className="text-gray-600">Vérification des accès...</p>
        </div>
      </div>
    );
  }

  // Non authentifié - afficher le formulaire de connexion
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-keyhole-line text-indigo-600 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Accès Administration</h1>
            <p className="text-gray-600">Connectez-vous avec vos identifiants sécurisés</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom d'utilisateur
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                placeholder="Entrez votre nom d'utilisateur"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-center">
                  <i className="ri-error-warning-line text-red-500 mr-2"></i>
                  <span className="text-red-700 text-sm">{error}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 px-4 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Connexion...
                </span>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <i className="ri-shield-check-line text-green-600 mr-2"></i>
                <h3 className="font-semibold text-green-900">Authentification Sécurisée</h3>
              </div>
              <p className="text-sm text-green-700">
                Vos identifiants sont maintenant stockés de manière sécurisée dans la base de données.
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => window.history.back()}
              className="text-gray-600 hover:text-gray-800 text-sm font-medium"
            >
              <i className="ri-arrow-left-line mr-1"></i>
              Retour au site
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authentifié - afficher le contenu protégé avec option de déconnexion
  return (
    <div>
      {children}
      
      {/* Bouton de déconnexion flottant */}
      <button
        onClick={handleLogout}
        className="fixed top-4 right-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors z-50 whitespace-nowrap"
        title="Se déconnecter"
      >
        <i className="ri-logout-box-line mr-2"></i>
        Déconnexion
      </button>
    </div>
  );
}

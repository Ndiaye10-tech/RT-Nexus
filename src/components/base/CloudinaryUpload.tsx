
import { useState, useId } from 'react';

interface CloudinaryUploadProps {
  onUpload: (url: string) => void;
  currentImage?: string;
  folder?: string;
  className?: string;
  accept?: string;
  maxSize?: number; // en MB
}

export default function CloudinaryUpload({ 
  onUpload, 
  currentImage,
  folder = 'rt-nexus',
  className = '',
  accept = 'image/*',
  maxSize = 5
}: CloudinaryUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const uniqueId = useId(); // Génère un ID unique pour chaque instance

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier la taille du fichier
    if (file.size > maxSize * 1024 * 1024) {
      setError(`Le fichier doit faire moins de ${maxSize}MB`);
      return;
    }

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      console.log('Début upload vers Cloudinary...');

      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/cloudinary-upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
        },
        body: formData
      });

      const data = await response.json();
      console.log('Réponse Cloudinary:', data);

      if (response.ok) {
        onUpload(data.url);
        setError('');
        console.log('Upload réussi:', data.url);
      } else {
        console.error('Erreur upload:', data);
        setError(data.error || 'Erreur lors de l\'upload');
      }
    } catch (error) {
      console.error('Erreur upload:', error);
      setError('Erreur de connexion');
    }

    setUploading(false);
    // Réinitialiser la valeur de l'input pour permettre de re-sélectionner le même fichier
    event.target.value = '';
  };

  const removeImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onUpload('');
  };

  const handleUploadClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!uploading) {
      const input = document.getElementById(`cloudinary-upload-${uniqueId}`) as HTMLInputElement;
      if (input) {
        input.click();
      }
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {currentImage && (
        <div className="relative">
          <img 
            src={currentImage} 
            alt="Image actuelle"
            className="w-full h-32 object-cover object-top rounded-lg border border-gray-200"
          />
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs transition-colors"
            title="Supprimer l'image"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>
      )}
      
      <div className="relative">
        <input
          type="file"
          accept={accept}
          onChange={handleFileUpload}
          disabled={uploading}
          className="hidden"
          id={`cloudinary-upload-${uniqueId}`}
        />
        
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={uploading}
          className={`
            flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg transition-colors
            ${uploading ? 'border-blue-300 bg-blue-50 cursor-not-allowed' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50 cursor-pointer'}
          `}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {uploading ? (
              <>
                <i className="ri-loader-4-line text-2xl text-blue-500 animate-spin mb-2"></i>
                <p className="text-sm text-blue-600">Upload en cours...</p>
              </>
            ) : (
              <>
                <i className="ri-cloud-upload-line text-2xl text-gray-400 mb-2"></i>
                <p className="mb-2 text-sm text-gray-500">
                  <span className="font-semibold">Cliquez pour uploader</span> ou glissez-déposez
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP (MAX. {maxSize}MB)</p>
              </>
            )}
          </div>
        </button>
      </div>

      {error && (
        <div className="p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
          <i className="ri-error-warning-line mr-1"></i>
          {error}
        </div>
      )}
    </div>
  );
}

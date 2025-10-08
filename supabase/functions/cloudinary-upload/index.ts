import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Récupérer les clés Cloudinary depuis les secrets
    const cloudName = Deno.env.get('CLOUDINARY_CLOUD_NAME')
    const apiKey = Deno.env.get('CLOUDINARY_API_KEY')
    const apiSecret = Deno.env.get('CLOUDINARY_API_SECRET')

    if (!cloudName || !apiKey || !apiSecret) {
      return new Response(
        JSON.stringify({ error: 'Configuration Cloudinary manquante' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (req.method === 'POST') {
      const formData = await req.formData()
      const file = formData.get('file') as File
      const folder = formData.get('folder') as string || 'rt-nexus'
      
      if (!file) {
        return new Response(
          JSON.stringify({ error: 'Aucun fichier fourni' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Convertir le fichier en base64
      const arrayBuffer = await file.arrayBuffer()
      const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
      const dataURI = `data:${file.type};base64,${base64}`

      // Générer la signature pour l'upload
      const timestamp = Math.round(Date.now() / 1000)
      const params = {
        timestamp: timestamp,
        folder: folder,
        upload_preset: 'rt_nexus_preset' // Vous devrez créer ce preset dans Cloudinary
      }

      // Créer la signature
      const crypto = await import('https://deno.land/std@0.168.0/crypto/mod.ts')
      const encoder = new TextEncoder()
      const paramsString = Object.entries(params)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, value]) => `${key}=${value}`)
        .join('&') + apiSecret

      const hashBuffer = await crypto.crypto.subtle.digest('SHA-1', encoder.encode(paramsString))
      const signature = Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')

      // Upload vers Cloudinary
      const uploadData = new FormData()
      uploadData.append('file', dataURI)
      uploadData.append('timestamp', timestamp.toString())
      uploadData.append('folder', folder)
      uploadData.append('api_key', apiKey)
      uploadData.append('signature', signature)

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: uploadData
        }
      )

      const result = await uploadResponse.json()

      if (!uploadResponse.ok) {
        return new Response(
          JSON.stringify({ error: 'Erreur upload Cloudinary', details: result }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ 
          url: result.secure_url,
          public_id: result.public_id,
          message: 'Image uploadée avec succès'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // GET - Générer une URL de transformation
    if (req.method === 'GET') {
      const url = new URL(req.url)
      const publicId = url.searchParams.get('public_id')
      const width = url.searchParams.get('width') || '400'
      const height = url.searchParams.get('height') || '300'
      const quality = url.searchParams.get('quality') || 'auto'
      const format = url.searchParams.get('format') || 'auto'

      if (!publicId) {
        return new Response(
          JSON.stringify({ error: 'public_id requis' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const transformedUrl = `https://res.cloudinary.com/${cloudName}/image/upload/w_${width},h_${height},c_fill,q_${quality},f_${format}/${publicId}`

      return new Response(
        JSON.stringify({ url: transformedUrl }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Méthode non autorisée' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
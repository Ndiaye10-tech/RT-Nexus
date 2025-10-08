import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const url = new URL(req.url)
    const method = req.method

    // GET - Récupérer les services touristiques
    if (method === 'GET') {
      const type = url.searchParams.get('type')
      
      let query = supabaseClient
        .from('tourism_services')
        .select('*')
        .order('created_at', { ascending: false })

      if (type) {
        query = query.eq('type', type)
      }

      const { data: services, error } = await query

      if (error) {
        console.error('Erreur GET tourism services:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ services }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // POST - Créer un nouveau service
    if (method === 'POST') {
      const serviceData = await req.json()
      
      const { data: newService, error } = await supabaseClient
        .from('tourism_services')
        .insert([{
          name: serviceData.name,
          type: serviceData.type,
          category: serviceData.category,
          description: serviceData.description,
          price: serviceData.price ? parseFloat(serviceData.price) : null,
          unit: serviceData.unit,
          location: serviceData.location || 'Richard Toll',
          image_url: serviceData.image_url,
          phone: serviceData.phone,
          whatsapp: serviceData.whatsapp,
          email: serviceData.email,
          website: serviceData.website,
          rating: serviceData.rating ? parseFloat(serviceData.rating) : 0,
          amenities: serviceData.amenities || [],
          specialties: serviceData.specialties || [],
          languages: serviceData.languages || [],
          experience: serviceData.experience,
          highlights: serviceData.highlights || [],
          best_time: serviceData.best_time,
          distance: serviceData.distance,
          featured: serviceData.featured || false,
          status: 'active',
          views: 0
        }])
        .select()
        .single()

      if (error) {
        console.error('Erreur POST tourism service:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ service: newService, message: 'Service créé avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // PUT - Modifier un service existant
    if (method === 'PUT') {
      const serviceData = await req.json()
      const serviceId = url.searchParams.get('id')

      if (!serviceId) {
        return new Response(
          JSON.stringify({ error: 'ID du service requis' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: updatedService, error } = await supabaseClient
        .from('tourism_services')
        .update({
          name: serviceData.name,
          type: serviceData.type,
          category: serviceData.category,
          description: serviceData.description,
          price: serviceData.price ? parseFloat(serviceData.price) : null,
          unit: serviceData.unit,
          location: serviceData.location,
          image_url: serviceData.image_url,
          phone: serviceData.phone,
          whatsapp: serviceData.whatsapp,
          email: serviceData.email,
          website: serviceData.website,
          rating: serviceData.rating ? parseFloat(serviceData.rating) : null,
          amenities: serviceData.amenities || [],
          specialties: serviceData.specialties || [],
          languages: serviceData.languages || [],
          experience: serviceData.experience,
          highlights: serviceData.highlights || [],
          best_time: serviceData.best_time,
          distance: serviceData.distance,
          featured: serviceData.featured,
          updated_at: new Date().toISOString()
        })
        .eq('id', serviceId)
        .select()
        .single()

      if (error) {
        console.error('Erreur PUT tourism service:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ service: updatedService, message: 'Service modifié avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // DELETE - Supprimer un service
    if (method === 'DELETE') {
      const serviceId = url.searchParams.get('id')

      if (!serviceId) {
        return new Response(
          JSON.stringify({ error: 'ID du service requis pour la suppression' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Tentative de suppression du service ID:', serviceId)

      // Vérifier d'abord si le service existe
      const { data: existingService, error: checkError } = await supabaseClient
        .from('tourism_services')
        .select('id, name')
        .eq('id', serviceId)
        .single()

      if (checkError) {
        console.error('Erreur lors de la vérification:', checkError)
        return new Response(
          JSON.stringify({ error: 'Service non trouvé: ' + checkError.message }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      if (!existingService) {
        return new Response(
          JSON.stringify({ error: 'Service non trouvé' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Procéder à la suppression
      const { error: deleteError } = await supabaseClient
        .from('tourism_services')
        .delete()
        .eq('id', serviceId)

      if (deleteError) {
        console.error('Erreur DELETE tourism service:', deleteError)
        return new Response(
          JSON.stringify({ error: 'Erreur lors de la suppression: ' + deleteError.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Service supprimé avec succès:', existingService.name)

      return new Response(
        JSON.stringify({ 
          message: 'Service supprimé avec succès',
          deleted_service: existingService
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Méthode non autorisée' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Erreur serveur tourism-management:', error)
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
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

    // GET - Récupérer les offres d'emploi
    if (method === 'GET') {
      const { data: jobs, error } = await supabaseClient
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Erreur GET jobs:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ jobs }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // POST - Créer une nouvelle offre
    if (method === 'POST') {
      const jobData = await req.json()
      
      const { data: newJob, error } = await supabaseClient
        .from('jobs')
        .insert([{
          title: jobData.title,
          company: jobData.company,
          location: jobData.location,
          contract_type: jobData.contract_type,
          salary: jobData.salary,
          category: jobData.category,
          description: jobData.description,
          phone: jobData.phone,
          whatsapp: jobData.whatsapp,
          email: jobData.email,
          status: 'active'
        }])
        .select()
        .single()

      if (error) {
        console.error('Erreur POST job:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ job: newJob, message: 'Offre créée avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // PUT - Modifier une offre existante
    if (method === 'PUT') {
      const jobData = await req.json()
      const jobId = url.searchParams.get('id')

      if (!jobId) {
        return new Response(
          JSON.stringify({ error: 'ID de l\'offre requis' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: updatedJob, error } = await supabaseClient
        .from('jobs')
        .update({
          title: jobData.title,
          company: jobData.company,
          location: jobData.location,
          contract_type: jobData.contract_type,
          salary: jobData.salary,
          category: jobData.category,
          description: jobData.description,
          phone: jobData.phone,
          whatsapp: jobData.whatsapp,
          email: jobData.email,
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId)
        .select()
        .single()

      if (error) {
        console.error('Erreur PUT job:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ job: updatedJob, message: 'Offre modifiée avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // DELETE - Supprimer une offre
    if (method === 'DELETE') {
      const jobId = url.searchParams.get('id')

      if (!jobId) {
        return new Response(
          JSON.stringify({ error: 'ID de l\'offre requis pour la suppression' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Tentative de suppression de l\'offre ID:', jobId)

      // Vérifier d'abord si l'offre existe
      const { data: existingJob, error: checkError } = await supabaseClient
        .from('jobs')
        .select('id, title')
        .eq('id', jobId)
        .single()

      if (checkError) {
        console.error('Erreur lors de la vérification:', checkError)
        return new Response(
          JSON.stringify({ error: 'Offre non trouvée: ' + checkError.message }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      if (!existingJob) {
        return new Response(
          JSON.stringify({ error: 'Offre non trouvée' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Procéder à la suppression
      const { error: deleteError } = await supabaseClient
        .from('jobs')
        .delete()
        .eq('id', jobId)

      if (deleteError) {
        console.error('Erreur DELETE job:', deleteError)
        return new Response(
          JSON.stringify({ error: 'Erreur lors de la suppression: ' + deleteError.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Offre supprimée avec succès:', existingJob.title)

      return new Response(
        JSON.stringify({ 
          message: 'Offre supprimée avec succès',
          deleted_job: existingJob
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Méthode non autorisée' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Erreur serveur jobs-management:', error)
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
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

    // GET - Récupérer les articles
    if (method === 'GET') {
      const category = url.searchParams.get('category')
      const featured = url.searchParams.get('featured')
      
      let query = supabaseClient
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false })

      if (category && category !== 'all') {
        query = query.eq('category', category)
      }

      if (featured === 'true') {
        query = query.eq('featured', true)
      }

      const { data: articles, error } = await query

      if (error) {
        console.error('Erreur GET articles:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ articles }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // POST - Créer un nouvel article
    if (method === 'POST') {
      const articleData = await req.json()
      
      const { data: newArticle, error } = await supabaseClient
        .from('articles')
        .insert([{
          title: articleData.title,
          content: articleData.content,
          excerpt: articleData.excerpt,
          category: articleData.category,
          image_url: articleData.image_url,
          author: articleData.author || 'Admin RT',
          featured: articleData.featured || false,
          status: 'active',
          views: 0
        }])
        .select()
        .single()

      if (error) {
        console.error('Erreur POST article:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ article: newArticle, message: 'Article créé avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // PUT - Modifier un article existant
    if (method === 'PUT') {
      const articleData = await req.json()
      const articleId = url.searchParams.get('id')

      if (!articleId) {
        return new Response(
          JSON.stringify({ error: 'ID de l\'article requis' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: updatedArticle, error } = await supabaseClient
        .from('articles')
        .update({
          title: articleData.title,
          content: articleData.content,
          excerpt: articleData.excerpt,
          category: articleData.category,
          image_url: articleData.image_url,
          author: articleData.author,
          featured: articleData.featured,
          updated_at: new Date().toISOString()
        })
        .eq('id', articleId)
        .select()
        .single()

      if (error) {
        console.error('Erreur PUT article:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ article: updatedArticle, message: 'Article modifié avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // DELETE - Supprimer un article
    if (method === 'DELETE') {
      const articleId = url.searchParams.get('id')

      if (!articleId) {
        return new Response(
          JSON.stringify({ error: 'ID de l\'article requis pour la suppression' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Tentative de suppression de l\'article ID:', articleId)

      // Vérifier d'abord si l'article existe
      const { data: existingArticle, error: checkError } = await supabaseClient
        .from('articles')
        .select('id, title')
        .eq('id', articleId)
        .single()

      if (checkError) {
        console.error('Erreur lors de la vérification:', checkError)
        return new Response(
          JSON.stringify({ error: 'Article non trouvé: ' + checkError.message }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      if (!existingArticle) {
        return new Response(
          JSON.stringify({ error: 'Article non trouvé' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Procéder à la suppression
      const { error: deleteError } = await supabaseClient
        .from('articles')
        .delete()
        .eq('id', articleId)

      if (deleteError) {
        console.error('Erreur DELETE article:', deleteError)
        return new Response(
          JSON.stringify({ error: 'Erreur lors de la suppression: ' + deleteError.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Article supprimé avec succès:', existingArticle.title)

      return new Response(
        JSON.stringify({ 
          message: 'Article supprimé avec succès',
          deleted_article: existingArticle
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Méthode non autorisée' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Erreur serveur articles-management:', error)
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
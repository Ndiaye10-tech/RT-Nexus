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

    // GET - Récupérer les produits
    if (method === 'GET') {
      const { data: products, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Erreur GET products:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ products }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // POST - Créer un nouveau produit
    if (method === 'POST') {
      const productData = await req.json()
      
      const { data: newProduct, error } = await supabaseClient
        .from('products')
        .insert([{
          name: productData.name,
          producer: productData.producer,
          price: productData.price,
          unit: productData.unit,
          quantity: productData.quantity,
          season: productData.season,
          category: productData.category,
          description: productData.description,
          image_url: productData.image_url,
          phone: productData.phone,
          whatsapp: productData.whatsapp,
          certification: productData.certification,
          location: productData.location,
          status: 'active'
        }])
        .select()
        .single()

      if (error) {
        console.error('Erreur POST product:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ product: newProduct, message: 'Produit créé avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // PUT - Modifier un produit existant
    if (method === 'PUT') {
      const productData = await req.json()
      const productId = url.searchParams.get('id')

      if (!productId) {
        return new Response(
          JSON.stringify({ error: 'ID du produit requis' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: updatedProduct, error } = await supabaseClient
        .from('products')
        .update({
          name: productData.name,
          producer: productData.producer,
          price: productData.price,
          unit: productData.unit,
          quantity: productData.quantity,
          season: productData.season,
          category: productData.category,
          description: productData.description,
          image_url: productData.image_url,
          phone: productData.phone,
          whatsapp: productData.whatsapp,
          certification: productData.certification,
          location: productData.location,
          updated_at: new Date().toISOString()
        })
        .eq('id', productId)
        .select()
        .single()

      if (error) {
        console.error('Erreur PUT product:', error)
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ product: updatedProduct, message: 'Produit modifié avec succès' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // DELETE - Supprimer un produit
    if (method === 'DELETE') {
      const productId = url.searchParams.get('id')

      if (!productId) {
        return new Response(
          JSON.stringify({ error: 'ID du produit requis pour la suppression' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Tentative de suppression du produit ID:', productId)

      // Vérifier d'abord si le produit existe
      const { data: existingProduct, error: checkError } = await supabaseClient
        .from('products')
        .select('id, name')
        .eq('id', productId)
        .single()

      if (checkError) {
        console.error('Erreur lors de la vérification:', checkError)
        return new Response(
          JSON.stringify({ error: 'Produit non trouvé: ' + checkError.message }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      if (!existingProduct) {
        return new Response(
          JSON.stringify({ error: 'Produit non trouvé' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Procéder à la suppression
      const { error: deleteError } = await supabaseClient
        .from('products')
        .delete()
        .eq('id', productId)

      if (deleteError) {
        console.error('Erreur DELETE product:', deleteError)
        return new Response(
          JSON.stringify({ error: 'Erreur lors de la suppression: ' + deleteError.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      console.log('Produit supprimé avec succès:', existingProduct.name)

      return new Response(
        JSON.stringify({ 
          message: 'Produit supprimé avec succès',
          deleted_product: existingProduct
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Méthode non autorisée' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Erreur serveur products-management:', error)
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
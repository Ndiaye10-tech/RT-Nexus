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

    const { username, password } = await req.json()

    if (!username || !password) {
      return new Response(
        JSON.stringify({ error: 'Nom d\'utilisateur et mot de passe requis' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Vérifier les identifiants avec la base de données
    const { data, error } = await supabaseClient
      .from('admin_users')
      .select('id, username')
      .eq('username', username)
      .eq('password_hash', supabaseClient.rpc('crypt', { password, salt: supabaseClient.rpc('password_hash') }))
      .single()

    if (error || !data) {
      // Vérification alternative avec requête SQL directe
      const { data: authData, error: authError } = await supabaseClient.rpc('verify_admin_password', {
        input_username: username,
        input_password: password
      })

      if (authError || !authData) {
        return new Response(
          JSON.stringify({ error: 'Identifiants incorrects' }),
          { 
            status: 401, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        )
      }
    }

    // Générer un token JWT simple
    const token = btoa(JSON.stringify({
      username: username,
      timestamp: Date.now(),
      expires: Date.now() + (24 * 60 * 60 * 1000) // 24h
    }))

    return new Response(
      JSON.stringify({ 
        success: true, 
        token: token,
        user: { username: username }
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Erreur serveur: ' + error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})
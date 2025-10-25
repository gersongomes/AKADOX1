"use server"

import { createClient } from "@/lib/supabase/server"

export async function getDocuments(filters?: {
  searchQuery?: string
  universidade?: string
  categoria?: string
  tipo?: string
  limit?: number
  offset?: number
}) {
  const supabase = await createClient()

  let query = supabase
    .from("documentos")
    .select(
      `
      id,
      titulo,
      descricao,
      tipo_arquivo,
      categoria,
      tags,
      downloads,
      visualizacoes,
      ano_publicacao,
      thumbnail_url,
      created_at,
      universidades (
        nome,
        codigo
      ),
      perfis_usuarios!documentos_autor_id_fkey (
        nome_completo,
        avatar_url
      )
    `,
    )
    .eq("aprovado", true)
    .order("created_at", { ascending: false })

  // Apply filters
  if (filters?.searchQuery) {
    query = query.or(
      `titulo.ilike.%${filters.searchQuery}%,descricao.ilike.%${filters.searchQuery}%,categoria.ilike.%${filters.searchQuery}%`,
    )
  }

  if (filters?.universidade) {
    query = query.eq("universidades.nome", filters.universidade)
  }

  if (filters?.categoria) {
    query = query.eq("categoria", filters.categoria)
  }

  if (filters?.tipo) {
    query = query.eq("tipo_arquivo", filters.tipo)
  }

  if (filters?.limit) {
    query = query.limit(filters.limit)
  }

  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
  }

  const { data, error } = await query

  if (error) {
    console.error("[v0] Error fetching documents:", error)
    return []
  }

  return data || []
}

export async function getDocumentById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("documentos")
    .select(
      `
      *,
      universidades (
        nome,
        codigo,
        logo_url
      ),
      cursos (
        nome,
        codigo
      ),
      disciplinas (
        nome,
        codigo
      ),
      perfis_usuarios!documentos_autor_id_fkey (
        nome_completo,
        avatar_url,
        tipo_usuario
      ),
      aprovado_por:perfis_usuarios!documentos_aprovado_por_fkey (
        nome_completo,
        avatar_url
      )
    `,
    )
    .eq("id", id)
    .single()

  if (error) {
    console.error("[v0] Error fetching document:", error)
    return null
  }

  // Increment view count
  await supabase
    .from("documentos")
    .update({ visualizacoes: (data.visualizacoes || 0) + 1 })
    .eq("id", id)

  return data
}

export async function getPopularDocuments(limit = 10) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("documentos")
    .select(
      `
      id,
      titulo,
      descricao,
      tipo_arquivo,
      categoria,
      downloads,
      visualizacoes,
      thumbnail_url,
      created_at,
      universidades (
        nome
      ),
      perfis_usuarios!documentos_autor_id_fkey (
        nome_completo
      )
    `,
    )
    .eq("aprovado", true)
    .order("downloads", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("[v0] Error fetching popular documents:", error)
    return []
  }

  return data || []
}

export async function getRecentDocuments(limit = 10) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("documentos")
    .select(
      `
      id,
      titulo,
      descricao,
      tipo_arquivo,
      categoria,
      downloads,
      visualizacoes,
      thumbnail_url,
      created_at,
      universidades (
        nome
      ),
      perfis_usuarios!documentos_autor_id_fkey (
        nome_completo
      )
    `,
    )
    .eq("aprovado", true)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("[v0] Error fetching recent documents:", error)
    return []
  }

  return data || []
}

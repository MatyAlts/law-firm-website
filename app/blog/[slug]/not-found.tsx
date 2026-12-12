import { ArticleState } from "./article-state"

export default function ArticleNotFound() {
  return (
    <ArticleState
      title="Artículo no encontrado."
      copy="Revisá el enlace o elegí otra publicación desde el blog."
    />
  )
}

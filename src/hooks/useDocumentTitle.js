import { useEffect } from 'react'

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} | ASANGHA`
  }, [title])
}

export default useDocumentTitle

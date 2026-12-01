import { useEffect } from "react"
import type { SEOData } from "../seo/seoMap"

export function useSEO(seo: SEOData) {
    useEffect(() => {
        document.title = seo.title

        const meta = document.querySelector("meta[name='description']")
        if (meta) {
            meta.setAttribute("content", seo.description)
        }
    }, [seo])
}
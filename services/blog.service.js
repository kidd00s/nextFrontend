    export async function ArticlesGetAll() {
        try {
            const response = await fetch("http://localhost:8888/article/get-all", {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })
    
            if(!response.ok) return null
    
            const rawData = await response.json()
            const data = rawData.data.articles
    
            return data
        } catch (error) {
            return null
        }
    }
    
    export async function ArticleGetBySlug(slug) {
        try {
            const response = await fetch(`http://localhost:8888/article/get/${slug}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })
    
            if(!response.ok) return null
    
            const rawData = await response.json()
            const data = rawData.data.article
    
            return data
        } catch (error) {
            return null
        }
    }


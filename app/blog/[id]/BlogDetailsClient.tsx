'use client'
import Layout from "@/components/layout/Layout"
import data from "@/util/blog.json"

interface Post {
    id: number
    title: string
    img: string
    category: string
    author: string
    date: string
}

export default function BlogDetailsClient({ id }: { id: string }) {
    const blogPost = data?.find((post: Post) => String(post.id) === String(id)) || null

    return (
        <>
            <Layout>
                {blogPost && (
                    <>
                        {blogPost.title}
                    </>
                )}
            </Layout>
        </>
    )
}
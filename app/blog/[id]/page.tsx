import data from "@/util/blog.json"
import BlogDetailsClient from "./BlogDetailsClient"

export function generateStaticParams() {
    return data.map((post) => ({
        id: String(post.id),
    }))
}

export default async function BlogDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    return <BlogDetailsClient id={id} />
}
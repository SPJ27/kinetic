import { db } from "@/db"
import { eq } from "drizzle-orm"
import { projects } from "@/db/schema"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth/auth"
import { headers } from "next/headers"
import { Inter } from "next/font/google"
import Navbar from "@/components/project/navbar"

const inter = Inter({ subsets: ["latin"] })

export default async function ProjectLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) return notFound()

    const project = await db.query.projects.findFirst({
        where: eq(projects.id, id),
        columns: { id: true, userId: true },
    })

    if (!project) return notFound()
    if (project.userId !== session.user.id && session.user.role !== "admin") return notFound()

    return (
        <div className={`mx-auto flex w-full max-w-6xl px-1 py-5 ${inter.className}`}>
            <Navbar projectId={project.id} />
            <div className="ml-6 w-full">{children}</div>
        </div>
    )
}
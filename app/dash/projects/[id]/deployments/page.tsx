import { db } from "@/db"
import { eq, and } from "drizzle-orm"
import { projects } from "@/db/schema"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth/auth"
import { headers } from "next/headers"
import Deployments from "@/components/project/deployments"

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })
    if (!session) return notFound()

    const project = await db.query.projects.findFirst({ where: and(eq(projects.id, id), eq(projects.userId, session.user.id)), with: { deployments: true, user: true } })

    if (!project) return notFound()

    return (

        <div className="ml-6 w-full">
            <Deployments project={project} />
        </div>
    )
}

export const metadata = {
    title: 'Project Deployments',
    description: 'Deployments for the project',
}
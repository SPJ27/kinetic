import { db } from "@/db"
import { eq, and } from "drizzle-orm"
import { projects } from "@/db/schema"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth/auth"
import { headers } from "next/headers"
import { Inter, Instrument_Serif } from "next/font/google"
import Link from "next/link"
import { LayoutDashboard, Rocket, Globe, KeyRound, Settings } from "lucide-react"
import EnvTextArea from "@/components/project/env-textarea"

const inter = Inter({ subsets: ["latin"] })
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400" })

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

    const admin = session.user.role === 'admin'
    const statusStyle: Record<string, string> = {
        active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
        failed: 'bg-red-50 text-red-700 ring-red-600/20',
        pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    }
    const dotStyle: Record<string, string> = {
        active: 'bg-emerald-500',
        failed: 'bg-red-500',
        building: 'bg-amber-500',
    }

    const latest = [...project.deployments].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0]
    const liveHost = `${project.subdomain}.app.sakshamjain.dev`

    const fields = [
        {
            label: 'Repository',
            value: (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-neutral-900">
                    {project.githubUrl.replace('https://github.com/', '')} ↗
                </a>
            ),
        },
        {
            label: 'Domain',
            value: (
                <a href={`https://${liveHost}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-neutral-900">
                    {liveHost} ↗
                </a>
            ),
        },
        {
            label: 'Commit',
            value: <span className="font-mono">{project.commit?.substring(0, 7) ?? '-'}</span>,
        },
        {
            label: 'Last deployed',
            value: latest
                ? new Date(latest.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                : '-',
        },
        ...(admin ? [{ label: 'Port', value: <span className="font-mono">{project.port}</span> }] : []),
    ]
    return (

            <div className="ml-6 w-full">

                {/* <Deployments project={project} />



            <Domains />



            <label className="text-xs text-neutral-400 font-semibold">Environment Variables</label>

                */}
            <EnvTextArea />

            </div>
    )
}

export const metadata = {
    title: 'Project Settings',
    description: 'Settings for the project',
}
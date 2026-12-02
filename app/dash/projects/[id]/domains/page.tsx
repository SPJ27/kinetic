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
import Domains from "@/components/project/domains"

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

    const project = await db.query.projects.findFirst({ where: and(eq(projects.id, id), eq(projects.userId, session.user.id)), with: { domains: true } })

    if (!project) return notFound()

    return (
        <div className="ml-6 w-full">
            <label className="text-xs text-neutral-400 font-semibold">Environment Variables</label>
            <Domains projectId={project.id} domains={project.domains}/>
            
        </div>
    )
}

export const metadata = {
    title: 'Project Domains',
    description: 'Domains for the project',
}
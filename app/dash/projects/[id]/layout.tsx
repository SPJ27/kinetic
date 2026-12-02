import { db } from "@/db"
import { eq, and } from "drizzle-orm"
import { projects } from "@/db/schema"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth/auth"
import { headers } from "next/headers"
import { Inter, Instrument_Serif } from "next/font/google"
import Link from "next/link"
import { LayoutDashboard, Rocket, Globe, KeyRound, Settings } from "lucide-react"

const inter = Inter({ subsets: ["latin"] })
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400" })

/*
Sensitive fields *admin only
 - port
 - dockerDeploymentId
*/



export default async function Page({
    children,
    params
}: {
    children: React.ReactNode,
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })
    if (!session) return notFound()

    const project = await db.query.projects.findFirst({ where: and(eq(projects.id, id), eq(projects.userId, session.user.id)), with: { deployments: true, user: true } })

    if (!project) return notFound()
    if (project.userId !== session.user.id && session.user.role !== 'admin') return notFound()
    const items = [
        { label: "Overview", path: "", icon: LayoutDashboard },
        { label: "Deployments", path: "/deployments", icon: Rocket },
        // { label: "Domains", path: "/domains", icon: Globe },
        { label: "Environment", path: "/env", icon: KeyRound },
    ]
    return (
        <div className={`mx-auto flex w-full max-w-6xl px-1 py-5 ${inter.className}`}>
            <nav
                aria-label="Project"
                className="flex gap-1 overflow-x-auto border-b border-neutral-200/80 pb-2 md:sticky md:top-5 md:w-56 md:shrink-0 md:flex-col md:self-start md:overflow-visible md:border-b-0 md:pb-0"
            >
                {items.map(({ label, path, icon: Icon }) => {
                    const href = '/dash/projects/' + `${project.id}` + path
                    const active = path === "/env"

                    return (
                        <Link
                            key={label}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`flex shrink-0 items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors ${active
                                    ? "bg-neutral-900 font-medium text-white"
                                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                                }`}
                        >
                            <Icon className="h-4 w-4" />
                            {label}
                        </Link>
                    )
                })}
            </nav>
            {children}
        </div>
    )
}

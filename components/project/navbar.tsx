"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Rocket, Globe, KeyRound } from "lucide-react"

const items = [
    { label: "Overview", path: "", icon: LayoutDashboard },
    { label: "Deployments", path: "/deployments", icon: Rocket },
    { label: "Domains", path: "/domains", icon: Globe },
    { label: "Environment", path: "/env", icon: KeyRound },
]

const Navbar = ({ projectId }: { projectId: string }) => {
    const pathname = usePathname()
    const base = `/dash/projects/${projectId}`

    return (
        <nav
            aria-label="Project"
            className="flex gap-1 overflow-x-auto border-b border-neutral-200/80 pb-2 md:sticky md:top-5 md:w-56 md:shrink-0 md:flex-col md:self-start md:overflow-visible md:border-b-0 md:pb-0"
        >
            {items.map(({ label, path, icon: Icon }) => {
                const href = base + path
                const active = path === "" ? pathname === href : pathname.startsWith(href)

                return (
                    <Link
                        key={label}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`flex shrink-0 items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors ${
                            active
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
    )
}

export default Navbar
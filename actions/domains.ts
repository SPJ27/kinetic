'use server'

import { db } from "@/db/index"
import { domains } from "@/db/schema/domains"
import { caddyQueue } from "@/queue/caddy.queue"
import { and, eq } from "drizzle-orm"

export async function addDomain(domain: string, projectId: string) {
    const existingDomain = await db.query.domains.findFirst({
        where: and(eq(domains.domain, domain), eq(domains.projectId, projectId))
    })

    if (existingDomain) return 
    await db.insert(domains).values(
        {
            domain,
            projectId
        }
    )
    await caddyQueue.add("mount-caddy", {});
}
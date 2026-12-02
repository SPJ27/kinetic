'use server'

import { db } from "@/db/index"
import { domains } from "@/db/schema/domains"
import { caddyQueue } from "@/queue/caddy.queue"
import { and, eq } from "drizzle-orm"
import { refresh } from "next/cache";

export async function addDomain(domain: string, projectId: string) {
    const existingDomain = await db.query.domains.findFirst({
        where: and(eq(domains.domain, domain), eq(domains.projectId, projectId))
    })
    console.log(domain, projectId, existingDomain)
    if (existingDomain) return 
    await db.insert(domains).values(
        {
            projectId,
            domain,
        }
    )
    await caddyQueue.add("mount-caddy", {});
    refresh()
}
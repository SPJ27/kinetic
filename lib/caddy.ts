import { db } from "@/db"

export const generateCaddyFile = async () => {
    const domains = await db.query.domains.findMany({
        with: {
            project: true,
        }
    })

    const caddyfile = `kinetic.sakshamjain.dev {
        reverse_proxy localhost:3000
    }` + domains.map((domain) => {
        return `
${domain}.kinetic.sakshamjain.dev {
    reverse_proxy localhost:${domain.project.port}
}
            `
    }).join("\n")

    return caddyfile
}
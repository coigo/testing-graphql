import { randomUUID } from "node:crypto"
import { prisma } from "./db"

export const crateUser = async (name: string) => {
    try {
        const data = {
                id: randomUUID(),
                name
            }
        await prisma.user.create({ data })
        return data
    }
    catch (err: any) {
        console.log(err)
        throw err
    }
}

export const getUser = async () => {
    try {
        return prisma.user.findMany()
    }
    catch (err: any) {
        console.log(err)
        return []
    }
}
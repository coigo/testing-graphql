import { randomUUIDv7 } from "bun";
import { createSchema, createYoga } from "graphql-yoga";
import { crateUser, getUser } from "./wewe";


const yoga = createYoga({
    graphqlEndpoint:'/',
    schema: createSchema({
        typeDefs: `
            type User {
                id:String
                name: String!
            }
            type Query {
                getUsers: [User!]!
            }
            type Mutation {
                createUser(name: String!): User!
            }
        `,        
        resolvers: {
            Query: {
                getUsers: async() => {
                    return await getUser()
                }

            },
            Mutation: {
                createUser: async (parent, args,ctx) => {
                    return await crateUser(args.name)
                }
            }
        }
    })
})

Bun.serve({
    fetch: yoga
})

console.log("Ligando.")
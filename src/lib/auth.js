import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_URL);
const db = client.db('PizzaHub');

export const auth = betterAuth({
    database: mongodbAdapter(db),
    trustedOrigins: [
        "http://localhost:3000",
        "https://pizza-hub-sygt-7q6ys3toa-salmansync.vercel.app",
    ],

    user: {
        additionalFields: {
            role: {
                type: "string",
                required: true,
                defaultValue: "customer",
                input: true,
            },
            premium: {
                type: "boolean",
                required: false,
                defaultValue: false,
                input: false, // security: যাতে কেউ API কল করে নিজেকে premium বানাতে না পারে
            },

        },
    },
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
        },
    }
});
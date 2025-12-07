import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

const handler = NextAuth({
    providers: [
        GithubProvider({
            clientId: "Ov23lidqLI2i1Gr7oICL",
            clientSecret: "34a649a131e55175ba8487a6ce63dc4fc21f9c6a"

        })
    ]
    
})


export {handler as GET, handler as POST}
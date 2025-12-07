"use client";
import { signIn, useSession, signOut } from "next-auth/react";
export default function Dashboard() {
    const {data:session, status} = useSession();
    if(status === "loading") {
        return <p>Loading...</p>
    }

    if (session) {
        return (
            <div>
                <p>User logged in!</p>
                <p>Signed in as: {session.user.name || session.user.email}</p>
                <button onClick={() => signOut()}> Sign Out</button>
            </div>
        )
    }
    return (
        <div>
            <p>Not signIn</p>
            <button onClick={() => signIn("github")}>sign in</button>
        </div>
    )
}
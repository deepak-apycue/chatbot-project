'use client'

import { HttpLink } from "@apollo/client";
import { InMemoryCache } from "@apollo/client";
import { ApolloClient } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";

const gqlLink = new HttpLink({
    uri: "http://localhost:3002/graphql"
})


const authLink = new SetContextLink( (prevCotext) => {
    const tokenObj: string | null = localStorage.getItem('username');
    const token = tokenObj ? JSON.parse(tokenObj) : null;

    console.log(token) // Log the token to verify it's being retrieved correctly

    return {
        headers: {
            ...prevCotext.headers,
            Authorization: token ? `Bearer ${token.state.token}` : ''
        }
    }
})


export const client = new ApolloClient({
    link: authLink.concat(gqlLink),
    cache: new InMemoryCache()
})

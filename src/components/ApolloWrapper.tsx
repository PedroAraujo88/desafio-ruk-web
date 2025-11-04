'use client'; 

import React, { useMemo } from 'react';
import { ApolloProvider } from '@apollo/client/react'; 
import { setContext } from '@apollo/client/link/context';
import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
} from '@apollo/client/core'; 

function createApolloClient() {
    
  const httpLink = new HttpLink({
    uri: 'http://localhost:3000/graphql',
  });

  const authLink = setContext(async (_, { headers }) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : '',
      },
    };
  });
  
  return new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache({
        typePolicies: {
            UserPublic: { keyFields: ['id'] },
            TelephonePublic: { keyFields: ['id'] },
        },
    }),
  });
}


export default function ApolloWrapper({ children }: { children: React.ReactNode }) {
  const client = useMemo(createApolloClient, []);
  
  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
}
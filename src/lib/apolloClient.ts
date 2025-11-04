import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

// 1. O HTTP Link para a conexão principal com o backend
const httpLink = new HttpLink({
  uri: 'http://localhost:3000/graphql',
});

// 2. O Auth Link para injetar o token JWT
const authLink = setContext(async (_, { headers }) => {
  // Pega o token do LocalStorage (apenas no cliente, navegador)
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // Retorna o cabeçalho para o contexto
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

// 3. O Cliente Apollo Final
export const apolloClient = new ApolloClient({
  // Combina o Auth Link (primeiro) com o HTTP Link (depois)
  link: authLink.concat(httpLink),
  cache: new InMemoryCache({
    // Configura o cache para entender seus objetos
    typePolicies: {
      UserPublic: {
        keyFields: ['id'],
      },
      TelephonePublic: {
        keyFields: ['id'],
      },
    },
  }),
});
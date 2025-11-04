// web/src/components/UserList.tsx
'use client';

import { useState } from 'react';
import { useQuery } from "@apollo/client/react"; 
import { gql } from "@apollo/client";

const LIST_USERS_QUERY = gql`
  query ListUsers($name: String) {
    listUsers(name: $name) {
      id
      name
      email
      created_at
    }
  }
`;

export default function UserList() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data, loading, error, refetch } = useQuery(LIST_USERS_QUERY, {
    variables: { name: searchTerm || undefined }
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTerm = e.target.value;
    setSearchTerm(newTerm);
    // Dispara a busca imediatamente para uma boa experiência
    refetch({ name: newTerm || undefined }); 
  };


  if (loading) return <div className="p-4 text-center text-indigo-600">Buscando usuários...</div>;
  if (error) return <div className="p-4 bg-red-100 text-red-700">Erro: {error.message}</div>;

  const users = data?.listUsers || [];

  return (
    <div className="space-y-6">
      {/* Input de Pesquisa Estilizado */}
      <input
        type="text"
        placeholder="Pesquisar usuário por nome..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="w-full p-3 border-2 border-gray-300 rounded-xl shadow-inner focus:border-indigo-500 focus:outline-none transition duration-150"
      />

      {/* Tabela/Lista Estilizada */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
        
        {users.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Nenhum usuário encontrado.</div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {users.map((user: any) => (
              <li key={user.id} className="flex justify-between items-center p-4 hover:bg-indigo-50 transition duration-150">
                
                {/* Nome e Email */}
                <div>
                  <p className="font-bold text-lg text-gray-900">{user.name}</p>
                  <p className="text-sm text-indigo-600">{user.email}</p>
                </div>
                
                {/* Data de Criação e ID */}
                <div className="text-right">
                  <p className="text-xs text-gray-500">Criado em: {new Date(user.created_at).toLocaleDateString('pt-BR')}</p>
                  <p className="text-xs text-gray-400 opacity-60">ID: {user.id.substring(0, 8)}...</p>
                </div>

              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
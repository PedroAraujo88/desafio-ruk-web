// web/src/components/UserCard.tsx
'use client';

import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";

const GET_USER_QUERY = gql`
  query GetUser {
    getUser {
      id
      name
      email
      created_at
      telephones {
        number
        area_code
      }
    }
  }
`;

export default function UserCard() {
  const { data, loading, error } = useQuery(GET_USER_QUERY);

  if (loading) return <div className="p-4 bg-gray-200 rounded-lg animate-pulse">Carregando seus dados...</div>;
  if (error) return <div className="p-4 bg-red-100 rounded-lg text-red-700">Erro ao carregar dados: {error.message}</div>;

  const user = data?.getUser;
  if (!user) return null;

  return (
    // ✅ Estilo Moderno: Fundo sutil, borda, sombra e padding
    <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-xl max-w-xl text-gray-800 transition duration-300 hover:shadow-2xl">
      
      {/* Cabeçalho */}
      <h3 className="text-3xl font-extrabold text-indigo-700 mb-2">{user.name}</h3>
      <p className="text-sm font-medium text-gray-500 mb-6 border-b pb-3">
        Cartão de Acesso Pessoal (JWT Válido)
      </p>
      
      {/* Detalhes */}
      <div className="space-y-4 text-sm">
        <p className="flex justify-between items-center">
          <strong className="text-gray-600">Email:</strong> 
          <span className="font-medium text-indigo-600">{user.email}</span>
        </p>
        
        <p className="flex justify-between items-center">
          <strong className="text-gray-600">Criado em:</strong> 
          <span>{new Date(user.created_at).toLocaleDateString('pt-BR')}</span>
        </p>
        
        <p className="flex justify-between items-start pt-4 border-t border-dashed border-gray-300">
          <strong className="text-gray-600">Telefones:</strong> 
          <div className="text-right">
            {user.telephones.map((tel: any, index: number) => (
              <span key={index} className="block text-indigo-600">
                ({tel.area_code}) {tel.number}
              </span>
            ))}
          </div>
        </p>
        
        <p className="pt-4 text-xs opacity-50 border-t border-gray-100">
          ID: {user.id}
        </p>
      </div>
    </div>
  );
}
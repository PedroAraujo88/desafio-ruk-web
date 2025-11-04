// web/src/components/SignUpForm.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client'; 
import { CreateUserInput } from '../gql/graphql'; 

const inputClasses = "w-full px-4 py-3 border border-gray-300 bg-gray-100 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm";
const labelClasses = "text-sm font-medium text-gray-700";

const SIGN_UP_MUTATION = gql`
  mutation SignUp($data: CreateUserInput!) {
    signUp(createUserData: $data) {
      id
      email
    }
  }
`;

export default function SignUpForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [telephones, setTelephones] = useState([{ number: 900000000, area_code: 11 }]);
  const [error, setError] = useState<string | null>(null);

  const [signUp, { loading }] = useMutation<any, any>(SIGN_UP_MUTATION);

  const handleTelephoneChange = (index: number, field: 'number' | 'area_code', value: string) => {
    const newPhones = [...telephones];
    newPhones[index] = { 
      ...newPhones[index], 
      [field]: parseInt(value) || 0
    };
    setTelephones(newPhones);
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const data: CreateUserInput = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        telephones: telephones.filter(t => t.number > 0 && t.area_code > 0),
    }

    try {
      await signUp({
        variables: { data },
      });

      alert('Cadastro realizado com sucesso! Faça login.');
      router.push('/login'); 

    } catch (e: any) {
      const message = e.message.includes('email') 
        ? 'Este email já está em uso.'
        : 'Erro ao cadastrar. Verifique os dados e tente novamente.';
      setError(message);
      console.error(e);
    }
  };

  return (
    <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
      
      {/* Nome */}
      <div>
        <label htmlFor="name" className={labelClasses}>Nome</label>
        <input id="name" name="name" type="text" required className={inputClasses} placeholder="Seu nome" onChange={handleFormChange} />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>Email</label>
        <input id="email" name="email" type="email" required className={inputClasses} placeholder="Email" onChange={handleFormChange} />
      </div>

      {/* Senha */}
      <div>
        <label htmlFor="password" className={labelClasses}>Senha</label>
        <input id="password" name="password" type="password" required className={inputClasses} placeholder="Senha" onChange={handleFormChange} />
      </div>

      {/* Telefones */}
      <div className="pt-2 border-t border-gray-200">
        <label className={labelClasses}>Telefones (Principal)</label>
        <div className="flex space-x-2 mt-1">
          <input
            type="number"
            placeholder="DDD (Ex: 11)"
            className={`${inputClasses} w-1/4`}
            value={telephones[0].area_code}
            onChange={(e) => handleTelephoneChange(0, 'area_code', e.target.value)}
          />
          <input
            type="number"
            placeholder="Número (Ex: 987654321)"
            className={`${inputClasses} w-3/4`}
            value={telephones[0].number}
            onChange={(e) => handleTelephoneChange(0, 'number', e.target.value)}
          />
        </div>
      </div>
      
      {error && <p className="text-sm text-red-600 text-center">{error}</p>}

      {/* Botão de Cadastro (Sign Up) */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 text-sm font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition duration-300 shadow-md"
        >
          {loading ? 'Cadastrando...' : 'Criar Conta (Sign Up)'}
        </button>
      </div>
      
      {/* Link para Login */}
      <div className="text-center text-sm text-gray-600 pt-2">
          Já tem conta?{' '}
          <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
            Voltar para Login
          </Link>
      </div>
    </form>
  );
}
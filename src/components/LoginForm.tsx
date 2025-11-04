'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gql } from '@apollo/client'; 
import { useMutation } from '@apollo/client/react';
import { SignInMutation, SignInMutationVariables } from '../gql/graphql'; 

const SIGN_IN_MUTATION = gql`
  mutation SignIn($email: String!, $password: String!) {
    signIn(signInData: { email: $email, password: $password }) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

const inputClasses = "w-full px-4 py-3 border border-gray-300 bg-gray-100 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm";
const labelClasses = "text-sm font-medium text-gray-700";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('teste8@desafio.com'); // Valor inicial para teste
  const [password, setPassword] = useState('SenhaSegura123'); // Valor inicial para teste
  const [error, setError] = useState<string | null>(null);

  const [signIn, { loading }] = useMutation<SignInMutation, SignInMutationVariables>(SIGN_IN_MUTATION);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await signIn({
        variables: { email, password },
      });

      const token = response.data?.signIn.token;
      
      if (token) {
        // 3. Sucesso: Salva o token e redireciona
        localStorage.setItem('token', token);
        router.push('/home'); 
      } else {
        setError('Falha ao obter token. Tente novamente.');
      }

    } catch (e: any) {
      const message = e.message.includes('Email ou senha inválidos') 
        ? 'Email ou senha inválidos. Verifique suas credenciais.'
        : 'Ocorreu um erro na rede. Tente mais tarde.';
      setError(message);
      console.error(e);
    }
  };

  return (
    <form className="mt-4 space-y-5" onSubmit={handleSubmit}>
      
      {/* Campo E-mail */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Login
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClasses}
          placeholder="Email or phone number"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      
      {/* Campo Senha */}
      <div>
        <label htmlFor="password" className={labelClasses}>
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={`${inputClasses} pr-10`}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 cursor-pointer">
            👁️
          </span>
        </div>
      </div>
      
      {/* Opções: Remember Me / Forgot Password */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="remember-me" className="ml-2 text-gray-700">
            Remember me
          </label>
        </div>

        <Link href="#" className="font-medium text-blue-600 hover:text-blue-500">
          Forgot password?
        </Link>
      </div>


      {/* Exibir Erro */}
      {error && (
        <p className="text-sm text-red-600 text-center">
          {error}
        </p>
      )}

      {/* Botão de Login (Sign In) */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-300 shadow-md"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </div>
      
      {/* Link para Sign Up */}
      <div className="text-center text-sm text-gray-600 pt-2">
          Don't have an account?{' '}
          <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
            Sign up now
          </Link>
      </div>
    </form>
  );
}
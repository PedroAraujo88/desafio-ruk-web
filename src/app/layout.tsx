import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ApolloWrapper from '@/components/ApolloWrapper'; // 💡 Importando o Provider

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Desafio Fullstack',
  description: 'Sistema de Login, Registro e Lista de Usuários',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {/* 💡 ENVOLVEMOS TODA A APLICAÇÃO */}
        <ApolloWrapper>
          {children}
        </ApolloWrapper>
      </body>
    </html>
  );
}
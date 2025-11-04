import LogoutButton from "@/components/LogoutButton";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-xl text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Login Realizado com Sucesso!
        </h1>
        <p className="text-gray-700 mb-8">
          Esta é a sua área restrita. O próximo passo é listar usuários aqui.
        </p>
        
        <div className="flex justify-center space-x-4">
          <Link 
            href="/dashboard"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Ir para Listagem
          </Link>
          <LogoutButton />
        </div>
      </div>
    </main>
  );
}
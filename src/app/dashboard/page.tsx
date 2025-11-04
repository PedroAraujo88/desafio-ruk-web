import UserCard from "@/components/UserCard";
import UserList from "@/components/UserList";
import LogoutButton from "@/components/LogoutButton";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      
      <header className="flex justify-between items-center mb-8 pb-4 border-b">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Área de Usuários
        </h1>
        <LogoutButton />
      </header>

      {/* 1. Cartão de Identificação (Requisito: Dados do Usuário Logado) */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Seus Dados (Cartão de Identificação)</h2>
        <UserCard />
      </section>

      {/* 2. Listagem e Pesquisa de Usuários (Requisito) */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Listagem e Pesquisa de Usuários</h2>
        <UserList />
      </section>

    </div>
  );
}
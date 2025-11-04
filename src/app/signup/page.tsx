import SignUpForm from "@/components/SignUpForm";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen">
      
      {/* 1. Área Esquerda (Gradiente / Imagem) */}
      <div className="hidden lg:flex lg:w-3/5 items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-200">
        <div className="text-3xl font-bold text-indigo-800">
            Sua Arte/Gráfico Aqui
        </div>
      </div>

      {/* 2. Área Direita (Formulário) */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 bg-white">
        
        <div className="w-full max-w-sm space-y-6">
          
          {/* Logo RUK */}
          <div className="text-left mb-8">
            {/* ... (Logo RUK com componente Image) ... */}
            <h1 className="text-4xl font-black text-gray-900">RUK</h1>
            <p className="text-xs text-gray-500">Consulting Matters</p>
          </div>

          {/* Mensagem de Boas-vindas */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-0">
            Crie sua conta
          </h2>

          {/* Componente principal de Cadastro */}
          <SignUpForm />
          
        </div>
      </div>
    </main>
  );
}
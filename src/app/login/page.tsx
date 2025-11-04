import LoginForm from "@/components/LoginForm";
import Image from "next/image"; // Precisamos do componente Image

export default function LoginPage() {
  return (
    <main className="flex min-h-screen">
      
      {/* 1. Área Esquerda (60%): Gradiente / Imagem */}
      <div className="hidden lg:flex lg:w-3/5 items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-200">
        {/* Placeholder para a imagem da empresa ou ilustração */}
        <div className="text-3xl font-bold text-indigo-800">
            {/*  */}
        </div>
      </div>

      {/* 2. Área Direita (40%): Formulário e Conteúdo */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 bg-white">
        
        {/* Container do Formulário (Figma: centralizado e limpo) */}
        <div className="w-full max-w-sm space-y-6">
          
          {/* Logo RUK (Placeholder) */}
          <div className="text-left mb-8">
            <Image
              src="/images/logo.png" // Caminho absoluto da pasta public/
              alt="RUK Consulting Logo"
              width={100} // Ajuste a largura conforme o Figma (ex: 100px)
              height={30} // Ajuste a altura
              priority // Carrega a logo mais rapidamente
              className="mb-1"
            />
          </div>

          {/* Mensagem de Boas-vindas (Figma) */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-0">
            Nice to see you again
          </h2>

          {/* Componente principal de Login */}
          <LoginForm />
          
        </div>
      </div>
    </main>
  );
}
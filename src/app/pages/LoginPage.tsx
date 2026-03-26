import React, { useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { DarkInput } from "../components/DarkInput";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");

  const handleEntrar = () => {
    if (!email || !senha) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }
    if (!email.includes("@")) {
      setErro("Por favor, insira um e-mail válido.");
      return;
    }
    setErro("");
    navigate("/inicio");
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo — ocupa o terço superior */}
        <div className="flex-none pt-14 pb-4">
          <Logo size="lg" />
        </div>

        {/* Formulário */}
        <div className="flex-1 flex flex-col justify-center gap-5 pb-6">
          <DarkInput
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            autoComplete="email"
            error={erro && !email ? "Preencha o e-mail" : ""}
          />

          <DarkInput
            label="Senha"
            type={mostrarSenha ? "text" : "password"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            rightElement={
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="text-[#555] hover:text-[#d2b066] transition-colors"
                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                {mostrarSenha ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            }
          />

          {erro && (
            <p className="text-[#e05555] text-[13px] text-center -mt-1">{erro}</p>
          )}
        </div>

        {/* Botões — parte inferior */}
        <div className="flex-none pb-10 space-y-3">
          <GoldButton variant="green" onClick={handleEntrar}>
            ENTRAR
          </GoldButton>
          <GoldButton variant="gold" onClick={() => navigate("/criar-conta")}>
            CRIAR CONTA
          </GoldButton>
          <GoldButton variant="gold" onClick={() => navigate("/esqueci-senha")}>
            ESQUECI MINHA SENHA
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}
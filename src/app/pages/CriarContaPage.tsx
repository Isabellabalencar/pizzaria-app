import React, { useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { DarkInput } from "../components/DarkInput";
import { PageHeader } from "../components/PageHeader";
import { Eye, EyeOff } from "lucide-react";

export default function CriarContaPage() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [erro, setErro] = useState("");

  const handleCriarConta = () => {
    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }
    if (!email.includes("@")) {
      setErro("Por favor, insira um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }
    setErro("");
    navigate("/inicio");
  };

  const formatTelefone = (value: string) => {
    const n = value.replace(/\D/g, "");
    if (n.length <= 2) return n;
    if (n.length <= 7) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
    return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7, 11)}`;
  };

  return (
    <MobileLayout scrollable>
      <div className="flex flex-col min-h-screen px-6 pt-12 pb-10">
        <PageHeader backTo="/" />

        <div className="mt-6 mb-6">
          <Logo size="md" />
        </div>

        <p className="text-white text-[17px] tracking-[0.07em] text-center mb-6">
          CRIAR CONTA
        </p>

        <div className="space-y-4 flex-1">
          <DarkInput
            label="Nome Completo"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome completo"
          />

          <DarkInput
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
          />

          <DarkInput
            label="Telefone / WhatsApp"
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(formatTelefone(e.target.value))}
            placeholder="(00) 00000-0000"
            maxLength={15}
          />

          <DarkInput
            label="Senha"
            type={mostrarSenha ? "text" : "password"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            rightElement={
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="text-[#555] hover:text-[#d2b066] transition-colors"
              >
                {mostrarSenha ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            }
          />

          <DarkInput
            label="Confirmar Senha"
            type={mostrarConfirmar ? "text" : "password"}
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            placeholder="Repita a senha"
            rightElement={
              <button
                type="button"
                onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                className="text-[#555] hover:text-[#d2b066] transition-colors"
              >
                {mostrarConfirmar ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            }
          />

          {erro && (
            <p className="text-[#e05555] text-[13px] text-center">{erro}</p>
          )}
        </div>

        <div className="space-y-3 mt-8">
          <GoldButton variant="green" onClick={handleCriarConta}>
            CRIAR CONTA
          </GoldButton>
          <GoldButton variant="gold" onClick={() => navigate("/")}>
            VOLTAR PARA O LOGIN
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}

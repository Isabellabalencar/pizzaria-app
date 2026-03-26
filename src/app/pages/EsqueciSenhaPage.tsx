import React, { useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { DarkInput } from "../components/DarkInput";
import { PageHeader } from "../components/PageHeader";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function EsqueciSenhaPage() {
  const navigate = useNavigate();
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarNova, setMostrarNova] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  const handleVerificarEmail = () => {
    if (!email) {
      setErro("Por favor, informe o seu e-mail.");
      return;
    }
    if (!email.includes("@")) {
      setErro("Por favor, insira um e-mail válido.");
      return;
    }
    setErro("");
    setEtapa(2);
  };

  const handleAlterarSenha = () => {
    if (!novaSenha || !confirmarSenha) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }
    if (novaSenha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }
    setErro("");
    setSucesso(true);
    setTimeout(() => navigate("/"), 2500);
  };

  if (sucesso) {
    return (
      <MobileLayout>
        <div className="flex flex-col items-center justify-center min-h-screen px-6">
          <CheckCircle2 size={72} color="#d2b066" strokeWidth={1.5} />
          <p className="text-white text-[18px] tracking-wide text-center mt-6">
            Senha alterada com sucesso!
          </p>
          <p className="text-[#d2b066]/60 text-[14px] text-center mt-3">
            Redirecionando para o login...
          </p>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-6 pt-12 pb-10">
        <PageHeader onBack={() => (etapa === 2 ? setEtapa(1) : navigate("/"))} />

        <div className="mt-6 mb-6">
          <Logo size="md" />
        </div>

        <p className="text-white text-[17px] tracking-[0.07em] text-center mb-2">
          RECUPERAR SENHA
        </p>
        <p className="text-[#d2b066]/60 text-[13px] text-center mb-8">
          {etapa === 1
            ? "Informe o e-mail cadastrado para continuar."
            : "Defina a sua nova senha de acesso."}
        </p>

        <div className="flex-1 flex flex-col justify-center gap-5">
          {etapa === 1 ? (
            <DarkInput
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              error={erro}
            />
          ) : (
            <>
              <DarkInput
                label="Nova Senha"
                type={mostrarNova ? "text" : "password"}
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setMostrarNova(!mostrarNova)}
                    className="text-[#555] hover:text-[#d2b066] transition-colors"
                  >
                    {mostrarNova ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                }
              />
              <DarkInput
                label="Confirmar Nova Senha"
                type={mostrarConfirmar ? "text" : "password"}
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                placeholder="Repita a nova senha"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                    className="text-[#555] hover:text-[#d2b066] transition-colors"
                  >
                    {mostrarConfirmar ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                }
                error={erro}
              />
            </>
          )}

          {erro && etapa === 1 && (
            <p className="text-[#e05555] text-[13px] text-center -mt-2">{erro}</p>
          )}
        </div>

        <div className="space-y-3 mt-8">
          {etapa === 1 ? (
            <GoldButton variant="gold" onClick={handleVerificarEmail}>
              CONTINUAR
            </GoldButton>
          ) : (
            <GoldButton variant="green" onClick={handleAlterarSenha}>
              ALTERAR SENHA
            </GoldButton>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}

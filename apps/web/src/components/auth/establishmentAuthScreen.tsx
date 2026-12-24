"use client";

import Link from "next/link";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import {
  FiArrowLeft,
  FiArrowRight,
  FiChevronDown,
  FiLock,
  FiMapPin,
} from "react-icons/fi";

type EstablishmentAuthMode = "login" | "signup";

function AuthField({
  label,
  type = "text",
  placeholder,
  autoComplete,
  value,
  onChange,
}: {
  label: string;
  type?: "text" | "email" | "password" | "tel";
  placeholder: string;
  autoComplete?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="block min-w-0 space-y-2 text-xs font-medium text-neutral-300">
      {label}
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={
          onChange ? (event) => onChange(event.currentTarget.value) : undefined
        }
        className="h-12 w-full min-w-0 appearance-none rounded-xl border border-white/10 bg-[#0b0b0b] px-4 text-base font-normal text-white outline-none placeholder:text-neutral-600 transition focus:border-[#B6FF00]/65"
      />
    </label>
  );
}

function AuthSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block min-w-0 space-y-2 text-xs font-medium text-neutral-300">
      {label}
      <span className="relative block">
        <select
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          className="h-12 w-full min-w-0 appearance-none rounded-xl border border-white/10 bg-[#0b0b0b] px-4 pr-10 text-base font-normal text-white outline-none transition focus:border-[#B6FF00]/65">
          <option value="" disabled>
            Seleciona uma opção
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-[#0b0b0b]">
              {option}
            </option>
          ))}
        </select>
        <FiChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
        />
      </span>
    </label>
  );
}

function BrandPanel() {
  return (
    <aside className="relative hidden min-h-dvh overflow-hidden bg-[#B6FF00] p-10 text-black lg:flex lg:flex-col lg:justify-between xl:p-14">
      <div className="absolute -right-36 -top-32 size-[520px] rounded-full border border-black/10" />
      <div className="absolute -right-20 -top-16 size-[380px] rounded-full border border-black/10" />
      <div className="relative z-10 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-black text-sm font-bold tracking-[0.12em] text-[#B6FF00]">
          K
        </span>
        <span>
          <span className="block text-sm font-bold tracking-[0.2em]">
            TUKWENDA
          </span>
          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.12em] text-black/55">
            Para estabelecimentos
          </span>
        </span>
      </div>

      <div className="relative z-10 my-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/55">
          O teu negócio, num só lugar
        </p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-[-0.05em] xl:text-6xl">
          Mais tempo para cuidar de quem entra pela tua porta.
        </h1>
        <p className="mt-5 max-w-md text-sm leading-6 text-black/65">
          Organiza os serviços, acompanha as reservas e dá aos teus clientes uma
          forma simples de marcar.
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-medium text-black/50">
        <span>Feito para negócios locais</span>
        <span>Angola · Português</span>
      </div>
    </aside>
  );
}

export function EstablishmentAuthScreen({
  mode,
}: {
  mode: EstablishmentAuthMode;
}) {
  const [signupStep, setSignupStep] = useState(1);
  const [signupData, setSignupData] = useState({
    businessName: "",
    category: "",
    province: "",
    contactName: "",
    email: "",
    whatsapp: "",
    password: "",
    passwordConfirm: "",
    acceptedTerms: false,
  });
  const isLogin = mode === "login";
  const signupContent = [
    {
      eyebrow: "PASSO 1 · O NEGÓCIO",
      title: "Conta-nos do teu negócio.",
      description:
        "Vamos preparar a TUKWENDA para o tipo de estabelecimento que tens.",
    },
    {
      eyebrow: "PASSO 2 · CONTACTOS",
      title: "Como falamos contigo?",
      description:
        "Estes contactos ajudam-te a gerir a conta e a receber novidades importantes.",
    },
    {
      eyebrow: "PASSO 3 · ACESSO",
      title: "Cria o teu acesso.",
      description:
        "Define uma palavra-passe para proteger a conta do estabelecimento.",
    },
  ][signupStep - 1];

  function updateSignupData(
    field: keyof typeof signupData,
    value: string | boolean,
  ) {
    setSignupData((current) => ({ ...current, [field]: value }));
  }

  return (
    <main className="min-h-dvh bg-black text-white lg:grid lg:grid-cols-[minmax(380px,0.92fr)_minmax(520px,1.08fr)]">
      <BrandPanel />
      <section className="flex min-h-dvh min-w-0 flex-col px-5 py-6 sm:px-8 sm:py-8 lg:items-center lg:justify-center lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[440px] items-center justify-between lg:hidden">
          <Link
            href="/login"
            aria-label="TUKWENDA, entrar na conta"
            className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-[#B6FF00] text-xs font-bold text-black">
              K
            </span>
            <span className="text-sm font-bold tracking-[0.18em]">
              TUKWENDA
            </span>
          </Link>
          <span className="text-[10px] text-neutral-500">
            PARA ESTABELECIMENTOS
          </span>
        </div>

        <div
          className={`mx-auto mt-10 w-full ${isLogin ? "max-w-[440px]" : "max-w-[560px]"} lg:mt-0`}>
          {isLogin ? (
            <>
              <div className="mb-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B6FF00]">
                  Bem-vindo de volta
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Entra na tua conta.
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  Continua a gerir o teu estabelecimento na TUKWENDA.
                </p>
              </div>
              <form
                className="space-y-4"
                aria-label="Entrar na conta"
                onSubmit={(event) => event.preventDefault()}>
                <AuthField
                  label="E-mail"
                  type="email"
                  placeholder="nome@estabelecimento.com"
                  autoComplete="email"
                />
                <AuthField
                  label="Palavra-passe"
                  type="password"
                  placeholder="A tua palavra-passe"
                  autoComplete="current-password"
                />
                <div className="flex items-center justify-between gap-3 pt-1 text-xs">
                  <label className="flex cursor-pointer items-center gap-2 text-neutral-400">
                    <input
                      type="checkbox"
                      className="size-4 accent-[#B6FF00]"
                    />
                    Manter sessão iniciada
                  </label>
                  <span className="text-neutral-500">Precisas de ajuda?</span>
                </div>
                <button
                  type="button"
                  className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B6FF00] px-4 text-sm font-semibold text-black transition hover:bg-[#a8ed00]">
                  Entrar no painel
                  <FiArrowRight aria-hidden="true" className="size-4" />
                </button>
              </form>
              <div className="mt-4 text-center text-xs text-neutral-500">
                Ainda não tens uma conta?{" "}
                <Link
                  href="/cadastro"
                  className="font-semibold text-[#B6FF00] underline-offset-4 transition hover:underline">
                  Criar conta
                </Link>
              </div>
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] text-neutral-600">OU</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <button
                type="button"
                className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-white/12 text-xs font-medium text-neutral-200 transition hover:border-white/25 hover:bg-white/[0.03] hover:text-white">
                <FaGoogle aria-hidden="true" className="size-4" />
                Continuar com Google
              </button>
            </>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B6FF00]">
                  {signupContent.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {signupContent.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  {signupContent.description}
                </p>
              </div>
              <div
                className="mb-6 grid grid-cols-3 gap-2"
                aria-label={`Passo ${signupStep} de 3`}>
                {["Negócio", "Contactos", "Acesso"].map((step, index) => (
                  <div key={step}>
                    <div
                      className={`h-1 rounded-full ${index < signupStep ? "bg-[#B6FF00]" : "bg-white/10"}`}
                    />
                    <p
                      className={`mt-2 text-[10px] ${index + 1 === signupStep ? "font-medium text-neutral-200" : "text-neutral-600"}`}>
                      {String(index + 1).padStart(2, "0")} · {step}
                    </p>
                  </div>
                ))}
              </div>

              <form
                className="space-y-4"
                aria-label="Criar conta do estabelecimento"
                onSubmit={(event) => event.preventDefault()}>
                {signupStep === 1 && (
                  <>
                    <AuthField
                      label="Nome do estabelecimento"
                      placeholder="Ex.: Castellino Nails"
                      autoComplete="organization"
                      value={signupData.businessName}
                      onChange={(value) =>
                        updateSignupData("businessName", value)
                      }
                    />
                    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                      <AuthSelect
                        label="Categoria"
                        options={[
                          "Salão de beleza",
                          "Barbearia",
                          "Estética e bem-estar",
                          "Saúde",
                          "Fitness",
                          "Outra",
                        ]}
                        value={signupData.category}
                        onChange={(value) =>
                          updateSignupData("category", value)
                        }
                      />
                      <AuthSelect
                        label="Província"
                        options={[
                          "Luanda",
                          "Benguela",
                          "Huambo",
                          "Huíla",
                          "Outra",
                        ]}
                        value={signupData.province}
                        onChange={(value) =>
                          updateSignupData("province", value)
                        }
                      />
                    </div>
                  </>
                )}
                {signupStep === 2 && (
                  <>
                    <AuthField
                      label="Nome do responsável"
                      placeholder="O teu nome completo"
                      autoComplete="name"
                      value={signupData.contactName}
                      onChange={(value) =>
                        updateSignupData("contactName", value)
                      }
                    />
                    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                      <AuthField
                        label="E-mail de contacto"
                        type="email"
                        placeholder="nome@estabelecimento.com"
                        autoComplete="email"
                        value={signupData.email}
                        onChange={(value) => updateSignupData("email", value)}
                      />
                      <AuthField
                        label="WhatsApp"
                        type="tel"
                        placeholder="+244 900 000 000"
                        autoComplete="tel"
                        value={signupData.whatsapp}
                        onChange={(value) =>
                          updateSignupData("whatsapp", value)
                        }
                      />
                    </div>
                  </>
                )}
                {signupStep === 3 && (
                  <>
                    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                      <AuthField
                        label="Palavra-passe"
                        type="password"
                        placeholder="Pelo menos 8 caracteres"
                        autoComplete="new-password"
                        value={signupData.password}
                        onChange={(value) =>
                          updateSignupData("password", value)
                        }
                      />
                      <AuthField
                        label="Confirmar palavra-passe"
                        type="password"
                        placeholder="Repete a palavra-passe"
                        autoComplete="new-password"
                        value={signupData.passwordConfirm}
                        onChange={(value) =>
                          updateSignupData("passwordConfirm", value)
                        }
                      />
                    </div>
                    <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-neutral-400">
                      <input
                        type="checkbox"
                        checked={signupData.acceptedTerms}
                        onChange={(event) =>
                          updateSignupData(
                            "acceptedTerms",
                            event.currentTarget.checked,
                          )
                        }
                        className="mt-0.5 size-4 shrink-0 accent-[#B6FF00]"
                      />
                      Aceito os termos de utilização e a política de privacidade
                      da TUKWENDA.
                    </label>
                  </>
                )}
                <div className="flex gap-3 pt-2">
                  {signupStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setSignupStep((step) => step - 1)}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/12 text-neutral-300 transition hover:bg-white/[0.04]"
                      aria-label="Voltar ao passo anterior">
                      <FiArrowLeft aria-hidden="true" className="size-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setSignupStep((step) => Math.min(3, step + 1))
                    }
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#B6FF00] px-4 text-sm font-semibold text-black transition hover:bg-[#a8ed00]">
                    {signupStep < 3 ? "Continuar" : "Criar conta gratuita"}
                    <FiArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </form>
              <div className="mt-5 text-center text-xs text-neutral-500">
                Já tens conta?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#B6FF00] underline-offset-4 transition hover:underline">
                  Entrar
                </Link>
              </div>
            </>
          )}

          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-neutral-600">
            <FiLock aria-hidden="true" className="size-3" />A tua conta e os
            dados do teu negócio ficam protegidos.
          </div>
          {!isLogin && (
            <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-neutral-600">
              <FiMapPin aria-hidden="true" className="size-3" />
              Feito para estabelecimentos em Angola.
            </p>
          )}
        </div>

        <footer className="mx-auto mt-auto flex w-full max-w-[440px] justify-between pt-10 text-[10px] text-neutral-600">
          <span>© TUKWENDA</span>
          <span>Ajuda e suporte</span>
        </footer>
      </section>
    </main>
  );
}

"use client";

import { useState } from "react";

type AccountHolderType = "PF" | "PJ";

interface AccountHolderProfile {
  holderType: AccountHolderType;
  fullName: string;
  email: string;
  document: string;
  companyName: string;
}

interface CategoryBudget {
  id: string;
  name: string;
  cap: number;
  spent: number;
}

const INITIAL_PROFILE: AccountHolderProfile = {
  holderType: "PF",
  fullName: "Titular Principal",
  email: "titular@pfm.local",
  document: "123.456.789-00",
  companyName: "",
};

const INITIAL_BUDGETS: CategoryBudget[] = [
  { id: "ALIMENTACAO", name: "Alimentação & Mercado", cap: 2400, spent: 1620 },
  { id: "TRANSPORTE", name: "Transporte & Combustível", cap: 900, spent: 765 },
  { id: "LAZER", name: "Lazer & Viagens", cap: 800, spent: 840 },
];

export default function ProfileOwnerLgpdPage() {
  const [profile, setProfile] = useState<AccountHolderProfile>(INITIAL_PROFILE);
  const [profileStatus, setProfileStatus] = useState<string | null>(null);
  const [budgets, setBudgets] = useState<CategoryBudget[]>(INITIAL_BUDGETS);
  const [kmsCard, setKmsCard] = useState("Nubank Ultravioleta •••• 4242");
  const [kmsStatus, setKmsStatus] = useState<string | null>(null);
  const [lgpdStatus, setLgpdStatus] = useState<string | null>(null);
  const [shredPhrase, setShredPhrase] = useState("");

  function handleHolderTypeChange(holderType: AccountHolderType) {
    setProfile((prev) => ({
      ...prev,
      holderType,
      document: holderType === "PJ" ? "12.345.678/0001-90" : "123.456.789-00",
      companyName: holderType === "PJ" ? prev.companyName || "Consultoria Financeira Ltda" : "",
    }));
    setProfileStatus(null);
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!profile.fullName.trim() || !profile.document.trim()) return;
    const label = profile.holderType === "PJ" ? "Pessoa Jurídica (PJ)" : "Pessoa Física (PF)";
    setProfileStatus(`Perfil ${label} salvo com isolamento RLS exclusivo do titular (OWNER).`);
  }

  function handleCapChange(id: string, delta: number) {
    setBudgets((prev) =>
      prev.map((b) => (b.id === id ? { ...b, cap: Math.max(200, b.cap + delta) } : b))
    );
  }

  return (
    <div className="space-y-6 w-full">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-[#DEFF8B] text-[#141D14]">
            Jornada 5 • US-13 (Single-Owner PF/PJ)
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141D14] mt-1">
            Central de Perfil do Titular (PF/PJ) &amp; Governança LGPD
          </h1>
          <p className="text-sm text-[#4A5A4A]">
            Titular único (Pessoa Física ou Jurídica), tetos por categoria, cofre KMS de cartões e exclusão criptográfica.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Perfil do Titular Único (PF / PJ) */}
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E2E9DC] p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#141D14]">
              Titular da Conta (Single-Owner)
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#DEFF8B] text-[#141D14]">
              OWNER • {profile.holderType}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Tipo de Titularidade">
            <button
              type="button"
              onClick={() => handleHolderTypeChange("PF")}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                profile.holderType === "PF"
                  ? "border-[#8CBA51] bg-[#DEFF8B]/50 text-[#141D14]"
                  : "border-[#E2E9DC] bg-[#F7F9F5] text-[#4A5A4A]"
              }`}
            >
              PF — Pessoa Física
            </button>
            <button
              type="button"
              onClick={() => handleHolderTypeChange("PJ")}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                profile.holderType === "PJ"
                  ? "border-[#8CBA51] bg-[#DEFF8B]/50 text-[#141D14]"
                  : "border-[#E2E9DC] bg-[#F7F9F5] text-[#4A5A4A]"
              }`}
            >
              PJ — Pessoa Jurídica
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="holder-name" className="block text-xs font-medium text-[#4A5A4A] mb-1">
                  Nome do Titular
                </label>
                <input
                  id="holder-name"
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2E9DC] bg-[#FFFFFF] px-3 py-2 text-sm text-[#141D14]"
                />
              </div>
              <div>
                <label htmlFor="holder-doc" className="block text-xs font-medium text-[#4A5A4A] mb-1">
                  {profile.holderType === "PJ" ? "CNPJ" : "CPF"}
                </label>
                <input
                  id="holder-doc"
                  type="text"
                  value={profile.document}
                  onChange={(e) => setProfile((prev) => ({ ...prev, document: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2E9DC] bg-[#FFFFFF] px-3 py-2 text-sm font-mono text-[#141D14]"
                />
              </div>
            </div>

            {profile.holderType === "PJ" && (
              <div>
                <label htmlFor="holder-company" className="block text-xs font-medium text-[#4A5A4A] mb-1">
                  Razão Social
                </label>
                <input
                  id="holder-company"
                  type="text"
                  value={profile.companyName}
                  onChange={(e) => setProfile((prev) => ({ ...prev, companyName: e.target.value }))}
                  placeholder="Razão Social da Empresa"
                  className="w-full rounded-xl border border-[#E2E9DC] bg-[#FFFFFF] px-3 py-2 text-sm text-[#141D14]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-[#4A5A4A]">
                Tenant isolado via PostgreSQL RLS • E-mail: <strong>{profile.email}</strong>
              </span>
              <button
                type="submit"
                className="rounded-xl bg-[#8CBA51] hover:bg-[#7aa842] text-white font-semibold text-sm px-4 py-2 transition-colors"
              >
                Salvar Perfil
              </button>
            </div>
          </form>

          {profileStatus && (
            <div className="text-xs font-medium text-[#141D14] bg-[#DEFF8B]/50 p-2.5 rounded-lg">
              {profileStatus}
            </div>
          )}
        </section>

        {/* Tetos por Categoria */}
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E2E9DC] p-5 space-y-4 shadow-sm">
          <h2 className="text-lg font-semibold text-[#141D14]">Tetos Orçamentários por Categoria</h2>
          <div className="space-y-4">
            {budgets.map((b) => {
              const pct = Math.round((b.spent / b.cap) * 100);
              const barColor =
                pct >= 100 ? "bg-[#FF5D6C]" : pct >= 80 ? "bg-[#FBCEB5]" : "bg-[#8CBA51]";
              const badgeClass =
                pct >= 100
                  ? "bg-[#FF5D6C] text-white"
                  : pct >= 80
                  ? "bg-[#FBCEB5] text-[#3D1E10]"
                  : "bg-[#DEFF8B] text-[#141D14]";
              return (
                <div key={b.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#141D14]">{b.name}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full tabular-nums ${badgeClass}`}>
                        {pct}%
                      </span>
                      <span className="tabular-nums text-xs text-[#4A5A4A]">
                        R$ {b.spent.toFixed(2)} / R$ {b.cap.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCapChange(b.id, 100)}
                        className="text-xs px-2 py-0.5 rounded border border-[#E2E9DC] hover:bg-[#F7F9F5]"
                      >
                        +R$ 100
                      </button>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F7F9F5] overflow-hidden border border-[#E2E9DC]">
                    <div
                      className={`h-full rounded-full transition-all ${barColor}`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cofre KMS de Cartões */}
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E2E9DC] p-5 space-y-3 shadow-sm">
          <h2 className="text-lg font-semibold text-[#141D14]">Cofre Criptografado KMS (Senhas PDF)</h2>
          <p className="text-xs text-[#4A5A4A]">
            Senhas de faturas PDF cifradas com Envelope Encryption AES-256-GCM e DEK exclusiva do tenant.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={kmsCard}
              onChange={(e) => setKmsCard(e.target.value)}
              className="flex-1 rounded-xl border border-[#E2E9DC] bg-[#F7F9F5] px-3 py-2 text-sm text-[#141D14]"
            >
              <option>Nubank Ultravioleta •••• 4242</option>
              <option>Itaú Personnalité •••• 8810</option>
            </select>
            <button
              type="button"
              onClick={() => setKmsStatus(`Senha do cartão "${kmsCard}" cifrada via AWS KMS.`)}
              className="rounded-xl bg-[#DEFF8B] text-[#141D14] font-semibold text-sm px-4 py-2 border border-[#8CBA51]/40"
            >
              Atualizar Senha KMS
            </button>
          </div>
          {kmsStatus && <div className="text-xs font-medium text-[#141D14] bg-[#DEFF8B]/50 p-2.5 rounded-lg">{kmsStatus}</div>}
        </section>

        {/* Governança LGPD & Crypto-Shredding */}
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E2E9DC] p-5 space-y-3 shadow-sm">
          <h2 className="text-lg font-semibold text-[#141D14]">Governança LGPD &amp; Crypto-Shredding</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLgpdStatus("Pacote JSON + CSV assinado gerado com checksum SHA-256.")}
              className="rounded-xl bg-[#8CBA51] text-white font-semibold text-sm px-4 py-2"
            >
              Exportar Dados (JSON/CSV)
            </button>
          </div>
          <div className="pt-2 border-t border-[#E2E9DC] space-y-2">
            <label className="block text-xs font-medium text-[#4A5A4A]">
              Para exclusão irrecuperável (Crypto-Shredding), digite{" "}
              <code className="font-mono text-[#FF5D6C]">EXCLUIR_DEFINITIVAMENTE_MINHA_CONTA</code>:
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={shredPhrase}
                onChange={(e) => setShredPhrase(e.target.value)}
                placeholder="EXCLUIR_DEFINITIVAMENTE_MINHA_CONTA"
                className="flex-1 rounded-xl border border-[#E2E9DC] px-3 py-2 text-xs text-[#141D14]"
              />
              <button
                type="button"
                disabled={shredPhrase !== "EXCLUIR_DEFINITIVAMENTE_MINHA_CONTA"}
                onClick={() =>
                  setLgpdStatus("DEK destruída no KMS — registros marcados como CRYPTO_SHREDDED.")
                }
                className="rounded-xl bg-[#FF5D6C] disabled:opacity-40 text-white font-semibold text-xs px-4 py-2"
              >
                Executar Crypto-Shredding
              </button>
            </div>
          </div>
          {lgpdStatus && <div className="text-xs font-medium text-[#141D14] bg-[#F7F9F5] border border-[#E2E9DC] p-2.5 rounded-lg">{lgpdStatus}</div>}
        </section>
      </div>
    </div>
  );
}

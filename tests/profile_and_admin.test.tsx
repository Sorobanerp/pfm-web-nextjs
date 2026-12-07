import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import ProfileOwnerLgpdPage from "@/app/profile/page";
import SaasAdminPage from "@/app/admin/page";

describe("ProfileOwnerLgpdPage (Journey 5 - US-13 Single-Owner PF/PJ)", () => {
  it("supports PF/PJ single-owner profile management, budget caps, KMS vault, LGPD export and Crypto-Shredding", () => {
    render(<ProfileOwnerLgpdPage />);
    expect(screen.getByText(/Central de Perfil do Titular \(PF\/PJ\) & Governança LGPD/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Convidar" })).not.toBeInTheDocument();

    // Save default PF profile
    const nameInput = screen.getByLabelText("Nome do Titular");
    const docInput = screen.getByLabelText("CPF");
    fireEvent.change(nameInput, { target: { value: "Carlos Dantas" } });
    fireEvent.change(docInput, { target: { value: "111.222.333-44" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar Perfil" }));
    expect(screen.getByText(/Perfil Pessoa Física \(PF\) salvo/)).toBeInTheDocument();

    // Empty name submit does nothing
    fireEvent.change(nameInput, { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar Perfil" }));

    // Switch to PJ and save
    fireEvent.click(screen.getByRole("button", { name: "PJ — Pessoa Jurídica" }));
    expect(screen.getByLabelText("CNPJ")).toBeInTheDocument();
    const companyInput = screen.getByLabelText("Razão Social");
    fireEvent.change(nameInput, { target: { value: "Carlos Dantas" } });
    fireEvent.change(companyInput, { target: { value: "Dantas Tech Ltda" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar Perfil" }));
    expect(screen.getByText(/Perfil Pessoa Jurídica \(PJ\) salvo/)).toBeInTheDocument();

    // Switch back to PF
    fireEvent.click(screen.getByRole("button", { name: "PF — Pessoa Física" }));
    expect(screen.getByLabelText("CPF")).toBeInTheDocument();

    // Increment budget cap
    const addBudgetButtons = screen.getAllByRole("button", { name: "+R$ 100" });
    fireEvent.click(addBudgetButtons[0]);
    expect(screen.getByText("R$ 1620.00 / R$ 2500.00")).toBeInTheDocument();

    // KMS card selection & update
    const kmsSelect = screen.getByRole("combobox");
    fireEvent.change(kmsSelect, { target: { value: "Itaú Personnalité •••• 8810" } });
    fireEvent.click(screen.getByRole("button", { name: "Atualizar Senha KMS" }));
    expect(screen.getByText(/cifrada via AWS KMS/)).toBeInTheDocument();

    // LGPD Export
    fireEvent.click(screen.getByRole("button", { name: "Exportar Dados (JSON/CSV)" }));
    expect(screen.getByText(/Pacote JSON \+ CSV assinado/)).toBeInTheDocument();

    // Crypto-Shredding
    const shredBtn = screen.getByRole("button", { name: "Executar Crypto-Shredding" });
    expect(shredBtn).toBeDisabled();
    const shredInput = screen.getByPlaceholderText("EXCLUIR_DEFINITIVAMENTE_MINHA_CONTA");
    fireEvent.change(shredInput, { target: { value: "EXCLUIR_DEFINITIVAMENTE_MINHA_CONTA" } });
    expect(shredBtn).not.toBeDisabled();
    fireEvent.click(shredBtn);
    expect(screen.getByText(/CRYPTO_SHREDDED/)).toBeInTheDocument();
  });
});

describe("SaasAdminPage (Journey 6 - US-12)", () => {
  it("renders zero-PII KPIs and updates tenant plans, statuses and quotas", () => {
    render(<SaasAdminPage />);
    expect(screen.getByText(/Painel SaaS Admin & Saúde Global do Produto/i)).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    const planSelect = screen.getByLabelText("Plano de Tenant #003 (PF)");
    fireEvent.change(planSelect, { target: { value: "BUSINESS_PJ" } });
    expect(screen.getByText("3 / 999")).toBeInTheDocument();

    const planSelect1 = screen.getByLabelText("Plano de Tenant #001 (Piloto PJ)");
    fireEvent.change(planSelect1, { target: { value: "FREE" } });
    expect(screen.getByText("4 / 3")).toBeInTheDocument();

    const statusSelect3 = screen.getByLabelText("Status de Tenant #003 (PF)");
    fireEvent.change(statusSelect3, { target: { value: "SUSPENDED" } });
    expect(statusSelect3.className).toContain("bg-[#FF5D6C]");

    const statusSelect2 = screen.getByLabelText("Status de Tenant #002 (PF)");
    fireEvent.change(statusSelect2, { target: { value: "ACTIVE" } });
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });
});

import React, { useState } from "react";

export default function VagaForm({
    value,
    onChange,
    estados,
    cidades,
    onEstadoChange,
    origem = "admin",
    disabled = false,
    loading = false,
    onSubmit,
    submitLabel = "Salvar vaga",
}) {
    const [erros, setErros] = useState({});

    const inputClass =
        "w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100";

    const labelClass =
        "block text-xs font-semibold text-slate-600 mb-1";

    const salarioACombinar = Boolean(value.salario_a_combinar);

    const validar = () => {
        const novosErros = {};

        if (!value.titulo?.trim()) {
            novosErros.titulo = "Informe o título da vaga.";
        }

        if (!value.area?.trim()) {
            novosErros.area = "Informe a área da vaga.";
        }

        if (!value.cidade_id) {
            novosErros.cidade_id = "Selecione uma cidade.";
        }

        if (!value.descricao?.trim()) {
            novosErros.descricao = "Informe a descrição da vaga.";
        }

        if (
            !salarioACombinar &&
            (
                value.salario === "" ||
                value.salario === null ||
                value.salario === undefined
            )
        ) {
            novosErros.salario = "Informe o salário ou marque A combinar.";
        }

        if (origem === "visitante") {
            const whatsapp = (value.whatsapp ?? "").replace(/\D/g, "");

            if (whatsapp.length < 10 || whatsapp.length > 11) {
                novosErros.whatsapp = "Informe um WhatsApp válido com DDD.";
            }
        }

        setErros(novosErros);

        return Object.keys(novosErros).length === 0;
    };

    const handleSubmit = () => {
        if (disabled || loading) return;

        if (!validar()) return;

        onSubmit?.();
    };

    const handleSalarioChange = (e) => {
        const somenteNumeros = e.target.value.replace(/\D/g, "");

        onChange("salario", somenteNumeros);

        if (erros.salario && somenteNumeros) {
            setErros((prev) => ({ ...prev, salario: "" }));
        }
    };

    const handleSalarioACombinar = (e) => {
        const marcado = e.target.checked;

        onChange("salario_a_combinar", marcado);

        if (marcado) {
            onChange("salario", "");
            setErros((prev) => ({ ...prev, salario: "" }));
        }
    };

    const handleChange = (campo, valor) => {
        onChange(campo, valor);

        if (erros[campo] && String(valor).trim()) {
            setErros((prev) => ({ ...prev, [campo]: "" }));
        }
    };

    const campoErro = (campo) =>
        erros[campo] ? "border-red-400 focus:ring-red-400" : "";

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">

                <div className="md:col-span-2">
                    <label className={labelClass}>Título da vaga *</label>
                    <input
                        className={`${inputClass} ${campoErro("titulo")}`}
                        value={value.titulo ?? ""}
                        onChange={(e) => handleChange("titulo", e.target.value)}
                        placeholder="Ex: Desenvolvedor Fullstack"
                        disabled={disabled || loading}
                    />
                    {erros.titulo && (
                        <p className="text-xs text-red-500 mt-1">{erros.titulo}</p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Estado</label>
                    <select
                        className={inputClass}
                        value={value.estado_id || ""}
                        onChange={(e) => onEstadoChange(e.target.value)}
                        disabled={disabled || loading}
                    >
                        <option value="">Selecione</option>
                        {estados.map((estado) => (
                            <option key={estado.id} value={estado.id}>
                                {estado.uf}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Cidade *</label>
                    <select
                        className={`${inputClass} ${campoErro("cidade_id")}`}
                        value={value.cidade_id || ""}
                        onChange={(e) => handleChange("cidade_id", e.target.value)}
                        disabled={!value.estado_id || disabled || loading}
                    >
                        <option value="">Selecione</option>
                        {cidades.map((cidade) => (
                            <option key={cidade.id} value={cidade.id}>
                                {cidade.nome}
                            </option>
                        ))}
                    </select>
                    {erros.cidade_id && (
                        <p className="text-xs text-red-500 mt-1">{erros.cidade_id}</p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Área *</label>
                    <input
                        className={`${inputClass} ${campoErro("area")}`}
                        value={value.area ?? ""}
                        onChange={(e) => handleChange("area", e.target.value)}
                        placeholder="Ex: Tecnologia, RH"
                        disabled={disabled || loading}
                    />
                    {erros.area && (
                        <p className="text-xs text-red-500 mt-1">{erros.area}</p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Modalidade</label>
                    <select
                        className={inputClass}
                        value={value.modalidade ?? "Presencial"}
                        onChange={(e) => onChange("modalidade", e.target.value)}
                        disabled={disabled || loading}
                    >
                        <option>Presencial</option>
                        <option>Híbrido</option>
                        <option>Remoto</option>
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Contrato</label>
                    <select
                        className={inputClass}
                        value={value.tipo ?? "CLT"}
                        onChange={(e) => onChange("tipo", e.target.value)}
                        disabled={disabled || loading}
                    >
                        <option>CLT</option>
                        <option>PJ</option>
                        <option>Estágio</option>
                        <option>Temporário</option>
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Senioridade</label>
                    <select
                        className={inputClass}
                        value={value.senioridade ?? "Júnior"}
                        onChange={(e) => onChange("senioridade", e.target.value)}
                        disabled={disabled || loading}
                    >
                        <option>Júnior</option>
                        <option>Pleno</option>
                        <option>Sênior</option>
                        <option>Liderança</option>
                    </select>
                </div>

                <div className="md:col-span-2">
                    <label className={labelClass}>Descrição da vaga *</label>
                    <textarea
                        className={`${inputClass} ${campoErro("descricao")}`}
                        rows={5}
                        value={value.descricao ?? ""}
                        onChange={(e) => handleChange("descricao", e.target.value)}
                        placeholder="Descreva as atividades e responsabilidades..."
                        disabled={disabled || loading}
                    />
                    {erros.descricao && (
                        <p className="text-xs text-red-500 mt-1">{erros.descricao}</p>
                    )}
                </div>

                <div className="md:col-span-2">
                    <label className={labelClass}>Competências necessárias</label>
                    <input
                        className={inputClass}
                        value={value.competencias ?? ""}
                        onChange={(e) => onChange("competencias", e.target.value)}
                        placeholder="Ex: React, PHP, Laravel, SQL"
                        disabled={disabled || loading}
                    />
                </div>

                <div>
                    <label className={labelClass}>Salário (R$)</label>
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={`${inputClass} ${campoErro("salario")}`}
                        value={value.salario ?? ""}
                        onChange={handleSalarioChange}
                        placeholder="Ex: 5000"
                        disabled={disabled || loading || salarioACombinar}
                    />

                    {erros.salario && (
                        <p className="text-xs text-red-500 mt-1">{erros.salario}</p>
                    )}

                    <label className="flex items-center gap-2 mt-3 text-sm text-slate-600 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={salarioACombinar}
                            onChange={handleSalarioACombinar}
                            disabled={disabled || loading}
                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        A combinar
                    </label>
                </div>

                <div>
                    <label className={labelClass}>Benefícios</label>
                    <input
                        className={inputClass}
                        value={value.beneficios ?? ""}
                        onChange={(e) => onChange("beneficios", e.target.value)}
                        placeholder="Ex: VA, VR, Plano de Saúde"
                        disabled={disabled || loading}
                    />
                </div> 
                {origem === "visitante" && (
                    <div className="md:col-span-2">
                        <label className={labelClass}>
                            WhatsApp para contato *
                        </label>

                        <input
                            type="tel"
                            inputMode="numeric"
                            className={`${inputClass} ${campoErro("whatsapp")}`}
                            value={value.whatsapp ?? ""}
                            onChange={(e) =>
                                handleChange(
                                    "whatsapp",
                                    e.target.value.replace(/\D/g, "").slice(0, 11)
                                )
                            }
                            placeholder="Ex: 16999999999"
                            disabled={disabled || loading}
                            required
                        />

                        {erros.whatsapp && (
                            <p className="text-xs text-red-500 mt-1">
                                {erros.whatsapp}
                            </p>
                        )}

                        <p className="text-xs text-slate-400 mt-1">
                            Informe o número com DDD.
                        </p>
                    </div>
                )}             

            </div>

            {onSubmit && (
                <div className="mt-6 flex justify-end">
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={disabled || loading}
                        className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                        {loading ? "Salvando..." : submitLabel}
                    </button>
                </div>
            )}
        </div>
    );
}



import React from "react";

export default function VagaForm({
    value,
    onChange,
    estados,
    cidades,
    onEstadoChange,
    disabled = false,
}) {
    const inputClass =
        "w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100";

    const labelClass =
        "block text-xs font-semibold text-slate-600 mb-1";

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">

            <div className="md:col-span-2">
                <label className={labelClass}>Título da vaga *</label>
                <input
                    className={inputClass}
                    value={value.titulo}
                    onChange={(e) => onChange("titulo", e.target.value)}
                    placeholder="Ex: Desenvolvedor Fullstack"
                    disabled={disabled}
                />
            </div>

            <div>
                <label className={labelClass}>Estado</label>
                <select
                    className={inputClass}
                    value={value.estado_id || ""}
                    onChange={(e) => onEstadoChange(e.target.value)}
                    disabled={disabled}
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
                <label className={labelClass}>Cidade</label>
                <select
                    className={inputClass}
                    value={value.cidade_id || ""}
                    onChange={(e) => onChange("cidade_id", e.target.value)}
                    disabled={!value.estado_id || disabled}
                >
                    <option value="">Selecione</option>
                    {cidades.map((cidade) => (
                        <option key={cidade.id} value={cidade.id}>
                            {cidade.nome}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className={labelClass}>Área *</label>
                <input
                    className={inputClass}
                    value={value.area}
                    onChange={(e) => onChange("area", e.target.value)}
                    placeholder="Ex: Tecnologia, RH"
                    disabled={disabled}
                />
            </div>

            <div>
                <label className={labelClass}>Modalidade</label>
                <select
                    className={inputClass}
                    value={value.modalidade}
                    onChange={(e) => onChange("modalidade", e.target.value)}
                    disabled={disabled}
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
                    value={value.tipo}
                    onChange={(e) => onChange("tipo", e.target.value)}
                    disabled={disabled}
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
                    value={value.senioridade}
                    onChange={(e) => onChange("senioridade", e.target.value)}
                    disabled={disabled}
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
                    className={inputClass}
                    rows={5}
                    value={value.descricao}
                    onChange={(e) => onChange("descricao", e.target.value)}
                    placeholder="Descreva as atividades e responsabilidades..."
                    disabled={disabled}
                />
            </div>

            <div className="md:col-span-2">
                <label className={labelClass}>Competências necessárias</label>
                <input
                    className={inputClass}
                    value={value.competencias}
                    onChange={(e) => onChange("competencias", e.target.value)}
                    placeholder="Ex: React, PHP, Laravel, SQL"
                    disabled={disabled}
                />
            </div>

            <div>
                <label className={labelClass}>Salário</label>
                <input
                    className={inputClass}
                    value={value.salario}
                    onChange={(e) => onChange("salario", e.target.value)}
                    placeholder="Ex: R$ 5.000,00"
                    disabled={disabled}
                />
            </div>

            <div>
                <label className={labelClass}>Benefícios</label>
                <input
                    className={inputClass}
                    value={value.beneficios}
                    onChange={(e) => onChange("beneficios", e.target.value)}
                    placeholder="Ex: VA, VR, Plano de Saúde"
                    disabled={disabled}
                />
            </div>

        </div>
    );
}

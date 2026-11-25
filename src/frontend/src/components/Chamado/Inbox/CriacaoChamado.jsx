import { ArrowLeft } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import mockChamados from "../../../assets/scripts/mock/mockChamados";
import { alertaAviso, alertaCarregando, alertaSucesso } from "../../../utils/alertaSite";

const nomesMeses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
];

function CriacaoChamado() {
    const [campoTitulo, setTitulo] = React.useState("");
    const [campoSala, setSala] = React.useState("");
    const [campoNumeroSala, setNumeroSala] = React.useState(false);
    const [campoDescricao, setDescricao] = React.useState("");
    const [campoCategoria, setCategoria] = React.useState("");
    const [campoDispositivo, setDispositivo] = React.useState("");
    const [enviando, setEnviando] = React.useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        if (enviando) return;

        if (!campoNumeroSala) {
            await alertaAviso({
                title: "Número da sala inválido",
                text: "Informe um número válido para a sala antes de enviar o chamado.",
            });
            return;
        }

        setEnviando(true);
        alertaCarregando({
            title: "Enviando chamado...",
            text: "Registrando sua solicitação no sistema.",
        });

        try {
            const today = new Date();
            const dia = today.getDate();
            const mesNome = nomesMeses[today.getMonth()];
            const ano = today.getFullYear();
            const hora = String(today.getHours()).padStart(2, "0");
            const minuto = String(today.getMinutes()).padStart(2, "0");

            const proximoId =
                mockChamados.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

            const newEntry = {
                id: proximoId,
                nome: "Usuário Debug",
                salvo: false,
                titulo: campoTitulo.trim(),
                sala: String(campoSala).trim(),
                descricao: campoDescricao.trim(),
                categoria: campoCategoria,
                cargo: "Supremo",
                dispositivo: campoDispositivo.trim(),
                data: `${dia}, ${mesNome} ${ano} - ${hora}:${minuto}`,
                lixeira: false,
                status: 3,
            };

            await new Promise((resolve) => setTimeout(resolve, 450));
            mockChamados.unshift(newEntry);

            await alertaSucesso({
                title: "Chamado enviado!",
                text: `O chamado #${newEntry.id} ("${newEntry.titulo}") foi enviado com sucesso e já está disponível no Inbox.`,
                confirmButtonText: "Ver no Inbox",
            });

            navigate("/inbox");
        } finally {
            setEnviando(false);
        }
    }

    React.useEffect(() => {
        if (campoSala !== "") {
            const numero = parseInt(campoSala, 10);
            setNumeroSala(!isNaN(numero));
        } else {
            setNumeroSala(false);
        }
    }, [campoSala]);

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-login bg-cover bg-center px-3 sm:px-4 py-6 sm:py-8 text-pri">
            <section className="flex w-full max-w-3xl flex-col gap-5 rounded-2xl sm:rounded-4xl border-2 border-sec bg-fundo-medio/30 p-5 sm:p-8 md:p-10 backdrop-blur-2xl">
                <Link
                    to="/inbox"
                    aria-label="Voltar para o Inbox"
                    className="w-fit rounded-lg p-1 text-borda transition-all duration-300 hover:text-pri focus-visible:outline-2 focus-visible:outline-accent"
                >
                    <ArrowLeft />
                </Link>

                <header>
                    <h1 className="text-2xl sm:text-3xl font-bold text-pri">
                        Criar Chamado
                    </h1>
                </header>

                <hr className="w-full border-0 h-px bg-borda/30" />

                <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
                    {/* Titulo */}
                    <div className="flex w-full flex-col gap-2">
                        <label htmlFor="Titulo" className="font-bold text-pri">
                            Titulo
                            <span className="ml-1 text-accent">*</span>
                        </label>

                        <input
                            id="Titulo"
                            type="text"
                            required
                            value={campoTitulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            placeholder="Insira seu Titulo"
                            className="w-full rounded-md border border-borda bg-fundo-razo p-3 text-pri placeholder:text-sec/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        />
                    </div>

                    {/* SALA */}
                    <div className="flex w-full flex-col gap-2">
                        <label htmlFor="sala" className="font-bold text-pri">
                            Sala
                            <span className="ml-1 text-accent">*</span>
                        </label>

                        <input
                            id="sala"
                            type="number"
                            required
                            value={campoSala}
                            onChange={(e) => setSala(e.target.value)}
                            placeholder="Ex: 39"
                            className="w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none rounded-md border border-borda bg-fundo-razo p-3 text-pri placeholder:text-sec/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        />
                        {campoSala !== "" && !campoNumeroSala && (
                            <p className="text-sm text-accent">Precisa ser um número</p>
                        )}
                    </div>

                    {/* CATEGORIA */}
                    <div className="flex w-full flex-col gap-2">
                        <label htmlFor="categoria" className="font-bold text-pri">
                            Categoria
                            <span className="ml-1 text-accent">*</span>
                        </label>

                        <select
                            id="categoria"
                            required
                            value={campoCategoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            className="w-full rounded-md border border-borda bg-fundo-razo p-3 text-pri focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                            <option value="" disabled>
                                Selecione uma categoria
                            </option>
                            <option value="Hardware">Hardware</option>
                            <option value="Software">Software</option>
                        </select>
                    </div>

                    {/* DISPOSITIVO */}
                    <div className="flex w-full flex-col gap-2">
                        <label htmlFor="dispositivo" className="font-bold text-pri">
                            Dispositivo
                            <span className="ml-1 text-accent">*</span>
                        </label>

                        <input
                            id="dispositivo"
                            type="text"
                            required
                            value={campoDispositivo}
                            onChange={(e) => setDispositivo(e.target.value)}
                            placeholder="Ex: Máquina 25"
                            className="w-full rounded-md border border-borda bg-fundo-razo p-3 text-pri placeholder:text-sec/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        />
                    </div>

                    {/* DESCRIÇÃO */}
                    <div className="flex w-full flex-col gap-2">
                        <label htmlFor="descricao" className="font-bold text-pri">
                            Descrição
                            <span className="ml-1 text-accent">*</span>
                        </label>

                        <textarea
                            id="descricao"
                            required
                            value={campoDescricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            rows="6"
                            placeholder="Descreva o problema ou solicitação"
                            className="w-full rounded-md border border-borda bg-fundo-razo p-3 text-pri placeholder:text-sec/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        />
                    </div>

                    <div className="flex items-center justify-center pt-2">
                        <button
                            type="submit"
                            disabled={enviando}
                            className="botao h-11 min-w-40 rounded-md bg-accent px-6 text-base font-bold text-white transition hover:brightness-110 disabled:opacity-60"
                        >
                            {enviando ? "Enviando..." : "Criar Chamado"}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}

export default CriacaoChamado;

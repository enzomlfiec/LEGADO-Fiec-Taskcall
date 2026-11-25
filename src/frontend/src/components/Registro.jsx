import { useNavigate } from "react-router-dom"
import React, { useEffect } from "react";
import userMockData from "../assets/scripts/mock/userMockData";
import { Link } from "react-router-dom";
import { EyeClosed } from "lucide-react";
import { Eye } from "lucide-react";

function Registro() {

    const navigate = useNavigate();
    const [campoRM, setCampoRM] = React.useState("")
    const [campoNome, setCampoNome] = React.useState("")
    const [campoEmail, setCampoEmail] = React.useState("")
    const [campoSenha, setCampoSenha] = React.useState("")
    const [campoValid, setCampoValid] = React.useState(false)
    const [passtype, setPassType] = React.useState("password")


    useEffect(() => {
        if (campoNome != "" && campoSenha != "" && campoRM != "" && campoEmail != "") {
            setCampoValid(true)
        } else { setCampoValid(false) }
    }, [campoNome, campoSenha, campoRM, campoEmail])

    function handleSubmit(event) {
        event.preventDefault()

        const rmExistente = userMockData.some((u) => u.RM === campoRM)
        const emailExistente = userMockData.some((u) => u.email === campoEmail)

        if (rmExistente && emailExistente) {
            alert("O Nº de Identificação (RM) e o Email informados já estão cadastrados. Por favor, revise ambos os campos.")
        } else if (rmExistente) {
            alert("Este Nº de Identificação (RM) já está cadastrado. Por favor, verifique o campo Nº de Identificação.")
        } else if (emailExistente) {
            alert("Este Email já está cadastrado. Por favor, verifique o campo Email.")
        } else {
            try {
                const cadastro = {
                    id: userMockData.length,
                    uid: crypto.randomUUID(),
                    email: campoEmail,
                    nome: campoNome,
                    RM: campoRM,
                    senha: campoSenha
                }

                userMockData.push(cadastro)

                if (userMockData.find((u) => u.uid === cadastro.uid)) {
                    alert("Usuario cadastrado com sucesso!.")
                    navigate("/login")
                } else {
                    throw new Error("Erro ao cadastrar usuario.")
                }
            } catch (error) {
                alert("Erro ao cadastrar usuario.")
                return
            }
            navigate("/login")
        }
    }

    // const userInfo = userMockData.find(validarUsuario)

    return (
        <div className="flex flex-col relative min-h-screen w-full items-center justify-center bg-login bg-cover px-4 py-6">
            <div className="flex flex-col relative w-full items-center justify-center gap-4">
                <img id="logo" src="public/assets/logo/logo-hor.png" alt="Logo FIEC Taskcall" className="w-full max-w-125 px-4" />
                <div className="flex w-full max-w-xl flex-col gap-4 items-baseline">


                    <form onSubmit={handleSubmit} className="relative flex w-full flex-col items-center text-pri bg-fundo-medio/20 backdrop-blur-sm p-6 sm:p-12 md:p-16 md:px-24 gap-3 rounded-4xl border-sec border-2">
                        <div className="flex w-full flex-col gap-4 items-baseline">
                            <div className="flex items-center justify-center">
                                <h1 className="select-none text-3xl font-bold">Cadastro</h1>
                            </div>
                            <div>
                                <label htmlFor="registro-nome" className="font-bold">Nome</label>
                                <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                            </div>
                            <input
                                id="registro-nome"
                                value={campoNome}
                                onChange={(e) => setCampoNome(e.target.value)}
                                className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 focus-visible:outline-2 focus-visible:outline-accent"
                                type="text"
                                required
                                placeholder="*Insira o nome do usuário."
                            />
                            <div>
                                <label htmlFor="registro-rm" className="font-bold">Nº de Identificação</label>
                                <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                            </div>
                            <input
                                id="registro-rm"
                                value={campoRM}
                                onChange={(e) => setCampoRM(e.target.value)}
                                className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 focus-visible:outline-2 focus-visible:outline-accent"
                                type="number"
                                required
                                placeholder="*Insira o Nº de Identificação do usuário."
                            />
                            <div>
                                <label htmlFor="registro-email" className="font-bold">Email</label>
                                <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                            </div>
                            <input
                                id="registro-email"
                                value={campoEmail}
                                onChange={(e) => setCampoEmail(e.target.value)}
                                className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 focus-visible:outline-2 focus-visible:outline-accent"
                                type="email"
                                required
                                placeholder="*Insira o Email do usuário."
                            />

                            <div>
                                <label htmlFor="registro-senha" className="font-bold">Senha</label>
                                <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                            </div>
                            <div className="flex w-full flex-row items-center justify-center gap-2">
                                <input
                                    id="registro-senha"
                                    value={campoSenha}
                                    onChange={(e) => setCampoSenha(e.target.value)}
                                    className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 focus-visible:outline-2 focus-visible:outline-accent"
                                    type={passtype}
                                    required
                                    placeholder="*Insira a senha vinculada ao perfil."
                                    minLength={8}
                                />
                                <button
                                    type="button"
                                    aria-label={passtype == "password" ? "Mostrar senha" : "Ocultar senha"}
                                    aria-pressed={passtype == "text"}
                                    className="cursor-pointer rounded p-1 text-pri focus-visible:outline-2 focus-visible:outline-accent"
                                    onClick={() => {
                                        if (passtype == "password") {
                                            setPassType("text")
                                        } else {
                                            setPassType("password")
                                        }
                                    }}
                                >
                                    {passtype == "password" ? <EyeClosed /> : <Eye />}
                                </button>
                            </div>
                            <br></br>

                            <br></br>
                        </div>
                        <div className="flex items-center justify-center">
                            <button type="submit" disabled={!campoValid} className="botao disabled:opacity-50 disabled:cursor-not-allowed! disabled:hover:scale-97 disabled:bg-[#740510] bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pri"> Cadastrar </button>
                        </div>

                        <p>
                            Já tem uma conta?
                            <Link to="/login" className="text-accent ml-2 hover:underline focus-visible:outline-2 focus-visible:outline-accent rounded">
                                Faça login
                            </Link>
                        </p>
                    </form>
                    {/* onClick={() => navigate("/tela-principal")} */}
                </div>
            </div>
        </div>
    )

}

export default Registro

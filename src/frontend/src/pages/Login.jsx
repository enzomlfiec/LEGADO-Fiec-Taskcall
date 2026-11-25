import { useNavigate } from "react-router-dom"
import React, { useEffect } from "react";
import userMockData from "../assets/scripts/mock/userMockData";
import { Link } from "react-router-dom";
import Registro from "../components/Registro";
import { EyeClosed } from "lucide-react";
import { Eye } from "lucide-react";

function Login() {

    const navigate = useNavigate();
    const [login, setLogin] = React.useState("")
    const [senha, setSenha] = React.useState("")
    const [valid, setValid] = React.useState(false)
    const [passtype, setPassType] = React.useState("password")
    

    useEffect(() => {
        if (senha != "" && login != "") {
            setValid(true)
        } else { setValid(false) }
    }, [senha, login])

    function handleSubmit(event) {
        event.preventDefault()


        const usuario = userMockData.find(

            function (usuario) {
                return (usuario.RM === login || usuario.email === login) &&
                    usuario.senha === senha
            })

        if (usuario) {
            navigate("/tela-principal")
        } else {
            alert("RM/Email ou senha incorretos. Verifique se digitou seu RM ou e-mail cadastrado e sua senha corretamente.")
        }
    }

    // const userInfo = userMockData.find(validarUsuario)

    return (
        <div className="flex flex-col relative min-h-screen w-full items-center justify-center bg-login bg-cover px-4 py-6">
            <div className="flex flex-col relative w-full items-center justify-center gap-4">
                <img id="logo" src="public/assets/logo/logo-hor.png" alt="Logo FIEC Taskcall" className="w-full max-w-125 px-4" />

                <form onSubmit={handleSubmit} className="relative flex w-full max-w-xl flex-col items-center text-pri bg-fundo-medio/20 backdrop-blur-sm p-6 sm:p-12 md:p-20 md:px-24 gap-3 rounded-4xl border-sec border-2">
                    <div className="flex w-full flex-col gap-4 items-baseline">

                        <div className="flex items-center justify-center">
                            <h1 className="select-none text-3xl font-bold">Entrar</h1>
                        </div>
                        <div>
                            <label htmlFor="login-identificacao" className="font-bold">RM ou Email</label>
                            <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                        </div>
                        <input
                            id="login-identificacao"
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 focus-visible:outline-2 focus-visible:outline-accent"
                            type="text"
                            required
                            placeholder="*Insira seu código RM ou Email."
                        />

                        <div>
                            <label htmlFor="login-senha" className="font-bold">Senha</label>
                            <span className="text-accent font-bold select-none" aria-hidden="true"> * </span>
                        </div>
                        <div className="flex w-full flex-row items-center justify-center gap-2">
                            <input
                                id="login-senha"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                className="text-pri bg-fundo-profundo font-medium w-full sm:w-lg max-w-full rounded-md p-2 [&::-ms-reveal]:hidden [&::-webkit-password-toggle-button]:hidden focus-visible:outline-2 focus-visible:outline-accent"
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

                    </div>
                    <div className="flex items-center justify-center mb-4">
                        <button type="submit" disabled={!valid} className="botao disabled:opacity-50 disabled:cursor-not-allowed! disabled:hover:scale-97 disabled:bg-[#740510] bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pri"> Entrar </button>
                    </div>
                    <p>
                        Não tem uma conta?
                        <Link to="/registro" className="text-accent ml-2 hover:underline focus-visible:outline-2 focus-visible:outline-accent rounded">
                            Cadastrar
                        </Link>
                    </p>
                    {/* onClick={() => navigate("/tela-principal")} */}
                </form>
            </div >
        </div >
    )

}

export default Login

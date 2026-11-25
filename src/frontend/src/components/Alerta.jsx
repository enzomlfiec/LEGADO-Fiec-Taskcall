import userInfo from '../assets/scripts/userInfo'
import { alertaSucesso } from '../utils/alertaSite'

const Alerta = () => {
    const nome = userInfo.name
    const cargo = userInfo.cargo
    const uid = userInfo.uid

    return alertaSucesso({
        title: `Olá, ${nome}`,
        html: `Cargo: ${cargo}<br><br>UID: ${uid}`,
        confirmButtonText: "Continuar",
    })
}

export default Alerta

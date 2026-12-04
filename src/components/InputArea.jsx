import './InputArea.css'
import { useState } from 'react';

async function enviarCookie() {
    const respuesta = await fetch("/api/session", {
        method: 'GET',
        credentials: "include"
    });
    const data = await respuesta.json();
    return { status: respuesta.status, data };
}

await enviarCookie();

function InputArea() {
    const [ peticionUsuario, setPeticionUsuario ] = useState("");

    return(
        <div className='inputArea'>
            <form>
                <textarea value={peticionUsuario} onChange={e => setPeticionUsuario(e.target.value)} />
                <br />
                <input type="submit" id="enviarConsulta" value="Enviar consulta" />
            </form>
        </div>
    );
}

export default InputArea
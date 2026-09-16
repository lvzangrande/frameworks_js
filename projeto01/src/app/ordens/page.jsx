"use client";
import { useState } from "react";
import "./style.css";

export default function Ordens(){
    const [ordens, setOrdens] = useState([]);

    //campos do form
    const [cliente,setCliente] = useState("");
    const [equipamento,setEquipamento] = useState("");
    const [descricao,setDescricao] = useState("");

    //mostrar erros de preenchimento?
    const [erro,setErro] = useState("");
    const [status,setStatus] = useState("");

    function cadastrarOrdem(event){
        event.preventDefault();//previne de recarregar a página

        // validar entradas
        if(
            cliente.trim() === "" ||
            equipamento.trim() === "" ||
            descricao.trim() === "" 
          ){
            setErro("Preencha todos os campos!");
            return;//encerra função
        }

        if(
            descricao.trim().length <= 15 || descricao.trim().length >= 100 
        ){
            alert('Quantidade fora do raio permitido(15 a 100 caracteres)');
            return;
        }
        const novaOrdem ={
            id: Date.now,
            cliente: cliente.trim(),
            equipamento: equipamento.trim(),
            descricao: descricao.trim(),
            status: "Aberta",
        }

        //add ordens
        setOrdens([...ordens, novaOrdem]);

        //clean campos
            // setCliente("");
            // setEquipamento("");
            // setDescricao("");
            // setErro("");
    }

    function altStatus(){
    
     setStatus('RESOLVIDA')

    }
    console.log(ordens);
    return(
        <main>
            <h1>Ordens de serviço</h1>

            <form onSubmit={cadastrarOrdem} id='form'>

                <div>
                    <label htmlFor="cliente">Cliente: </label>
                    <input 
                    type="text"
                    name="cliente"
                    id="cliente"
                    value={cliente}
                    placeholder="Nome do cliente"
                    onChange={
                        (event) =>setCliente(event.target.value)
                    }
                    />  

                </div>
                                <div>
                    <label htmlFor="equipamento">equipamento: </label>
                    <input 
                    type="text"
                    name="equipamento"
                    id="equipamento"
                    value={equipamento}
                    placeholder="Nome do equipamento"
                    onChange={
                        (event) =>setEquipamento(event.target.value)
                    }
                    />  
        
                </div>
                                <div>
                    <label htmlFor="cliente">Descrição: </label>
                    <input 
                    type="textarea"
                    name="descricao"
                    id="descricao"
                    value={descricao}
                    placeholder="Descrição do problema"
                    onChange={
                        (event) => setDescricao(event.target.value)
                    }
                    />  
                </div>
                {erro != "" && <p>{erro}</p>}

                <button type="submit">Cadastrar</button>

            </form>
                <div id="table">
                    <table>
                        <tr>
                                <td>Cliente</td>
                                <td>Equipamento</td>
                                <td>Descrição</td>
                                <td>Status</td>
                                <td>Fechar</td>
                            </tr>
                           {ordens.map((ordem) => (
                            <tr key={ordem.id}>
                                <td>{ordem.cliente}</td>
                                <td>{ordem.equipamento}</td>
                                <td>{ordem.descricao}</td>
                                <td>{ordem.status}</td>
                                <td><div id="statusC" onclick='altStatus'></div></td>
                            </tr>
                        ))}
                    </table>
                </div>
        </main>
    )
};
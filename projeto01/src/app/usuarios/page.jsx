"use client";

import { useEffect, useState } from "react";

export default function Usuarios(){

    const [listaUsers, setListaUsers] = useState([]);
    const [msgErro, setMsgErro] = useState("");

    useEffect(()=>{
        fetch("https://randomuser.me/api/?results=10")
        .then(//happy path
            res => res.json())
        .then(data => {
            console.log(data);
            setListaUsers(data.results)
            setMsgErro("");
        })
        .catch(error =>setMsgErro(error.message));
    } ,[]);//[] váriavel a ser monitorada, se estiver vazia executa ao carregar a tela

    return(
        <main>
            <h1>Lista de Usuarios</h1>
            {msgErro !== "" && <p>ERRO: {msgErro}</p>}

            {listaUsers.length > 0 ? 
            <div>
                {listaUsers.map((user,idx) =>{
                    return(
                        <div key={idx}>
                            <h3>{user.name.first} {user.name.last}</h3>
                            <img src={user.picture.large} alt=""/>
                        </div>
                    )
                })}
            </div>:

            <div>
                <p>Sem nenhum usuário...</p>
            </div>
            }
        </main>
    )
}
//Promise dois stats -> resolvida, não resolvida
//Objeto do javascript que deve ser tratado
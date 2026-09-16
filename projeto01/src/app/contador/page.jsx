"use client"
import { useEffect, useState } from "react";

export default function Contador(){
    const [contador, setContador ] = useState(0);
    function addUmContador(){
        if(contador >= 100){
            alert('O número não pode ser menor do que zero!')
        }
        else{
            setContador(contador+1)
        }
        
    }
        function rmUmContador(){
        if(contador <= -5){
            alert('O número não pode ser menor do que zero!')
        }
        else{
            setContador(contador-1)
        }
        
    }

    useEffect (()=>{console.log(contador)},[contador])
    return(
        <>
        <h1>Desenvolvendo um contador</h1>
        <p>Valor <b>{contador}</b></p>
        <div></div>
         <button type="button" onClick={rmUmContador}> - </button>
         <button type="button" onClick={addUmContador}> + </button>
        </>
    )
}
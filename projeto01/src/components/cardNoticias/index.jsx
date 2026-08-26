import "./cardNoticias.css"

export default function CardProduto({
    titulo,
       noticia,
       fonte
})
{
    return(
        <div className="card">
            <h2>{titulo}</h2>
            <h4>{noticia}</h4>
            <h5>{fonte}</h5>
        </div>
    )
}
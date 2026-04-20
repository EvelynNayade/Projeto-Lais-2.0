import '../../../style/componentes/Paginas/CardParceiros.sass'
const parceiros = [
    {
        id:1, 
        nome: "Governo do Estado do Rio Grande do Norte.", 
        sigla:"Governo do RN"
    },
    {
        id:2, 
        nome: "Secretaria de Saúde do Estado do Rio Grande do Norte", 
        sigla:"SESAP"
    },
    {
        id:3, 
        nome: "Universidade Federal do Rio Grande do Norte.", 
        sigla:"UFRN"
    },
    {
        id:4, 
        nome: "Hospital Onofre Lopes: Hospital Universitário da UFRN (Universidade Federal do Rio Grande do Norte). ", 
        sigla:"HUOL"
    }
]

function CardParceiros() {
    const nomes = parceiros.map((parceiros) =>
          <div key={parceiros.id}>
            <p >{parceiros.nome}</p>
          </div>
          );
    const sigla = parceiros.map((parceiros) =>
          <div key={parceiros.id}>
            <h3>{parceiros.sigla}</h3>
          </div>
          );

    return (
        <div id="parceiros">
            <h2> Parceiros</h2>
            <div className='card'>
                <div className='siglas'>{sigla}</div>
                <div className='nomes'>{nomes}</div>
            </div>
            
        </div>  
        );
}

export default CardParceiros;
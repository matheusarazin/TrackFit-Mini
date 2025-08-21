interface MotivationalMessageProps{
    mensage:string;
    author:string;
}

export function WorkoutCard( props: MotivationalMessageProps) {
    return(
     <div style ={{border: "1px solid #ccc", padding :16, marginBottom: 12}}>
        <h2>{props.mensage}("O sucesso é a soma de pequenos esforços repetidos dia após dia")</h2>
        <p>author:{props.author}("Robert Collier")</p>

     
    
        </div>
    );
}


interface CardProps {
    name: string;
    height: number;
    gender: string;
     number: string | number;
    
}

export function Card({ name, height, gender, number }: CardProps) {
    return (
       <div className="border border-amber-700">
            <p>{number}</p>
            <h1>{name}</h1>
            <h3>{height}</h3>
            <p>{gender}</p>
       </div>
    );
}




interface CardProps {
    name: string;
    height: number;
    gender: string;
     number: string | number;
    
}

export function Card({ name, height, gender, number }: CardProps) {
    return (
       <div className="border border-gray-700 bg-blue-950 text-white">
            <p className="border bg-green-900">Nº{number}</p>
            <h1>{name}</h1>
            <h3>{height}</h3>
            <p>{gender}</p>
       </div>
    );
}


import { usePerson } from "../hooks/usePerson";

interface CardProps {
    name: string;
    height: number;
    gender: string;
    onBotaoClick?: () => void;
}

export function Card({ name, height, gender }: CardProps) {
    return (
        <article className="card">
            <h1>{name}</h1>
            <h3>{height}</h3>
            <p>{gender}</p>


        </article>
    );
}


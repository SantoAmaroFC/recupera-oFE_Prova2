import { Card } from "../cards";
import { usePerson } from "../hooks/usePerson"

export default function PeoplePage() {
    const { data } = usePerson();

    console.log(data)

    return (
        <div className="grid grid-cols-4 gap-8 p-8">
            {data?.map((person, index) => (
                <Card
                    number={index + 1}
                    name={person.name}
                    height={person.height}
                    gender={person.gender}
                    key={index}
                />
            ))}
        </div>
    )
}

//name
//height
//gender
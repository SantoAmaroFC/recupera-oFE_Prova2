import { Card } from "../cards";
import { usePerson } from "../hooks/usePerson"

export default function PeoplePage(){
    const { data } = usePerson();

    console.log(data)

    return(
        <div className="grid-cols-4">
            <Card name={data.age}
            name=""
            height={data.height}
            gender="data.gender"


            
            
            />

        </div>
    )
}

//name
//height
//gender
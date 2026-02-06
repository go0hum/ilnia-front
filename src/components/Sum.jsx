import { useState } from "react"
import SumService from "../services/SumService"

const Sum = () => {
    const [numbera, setNumbera] = useState(0)
    const [numberb, setNumberb] = useState(0)
    const [sum, setSum] = useState(0)

    const handleSum = () => {
        setSum("Calculating...");
        SumService.sum({ a: numbera, b: numberb })
            .then(response => {
                setSum(response.data.sum)
            })
            .catch(e => {
                setSum(e.response.data.error)
            })
    }

    return (
        <div>
            <h1>Sum</h1>
            <input type="number" value={numbera} onChange={(e) => setNumbera(e.target.value)} />
            <input type="number" value={numberb} onChange={(e) => setNumberb(e.target.value)} />
            <button onClick={handleSum}>Calculate</button>
            <p>Result: {sum}</p>
        </div>
    )
}

export default Sum
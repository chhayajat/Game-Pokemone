import { useContext } from "react"
import pokeBall from "../assets/ball.png"
import PokeContext from "../context/PokeContext"

const Scoreboard = () => {

    const { score, life } = useContext(PokeContext)

    return (
        <div className="flex items-center justify-between border border-gray-200 p-4 rounded-md mb-4">
            <h2 className='font-semibold text-gray-600'>Score: {score}</h2>
            <div className="flex space-x-2">
                {
                    life === 3 ? (<>
                        <img className="h-6" src={pokeBall} alt="" />
                        <img className="h-6" src={pokeBall} alt="" />
                        <img className="h-6" src={pokeBall} alt="" />
                    </>) : life === 2 ? (<>
                        <img className="h-6" src={pokeBall} alt="" />
                        <img className="h-6" src={pokeBall} alt="" />
                    </>) : (<>
                        <img className="h-6" src={pokeBall} alt="" />
                    </>)
                }
            </div>
        </div>
    )
}

export default Scoreboard

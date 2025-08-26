import React, { useContext } from 'react'
import PokeContext from '../context/PokeContext'

const PokeCard = () => {

    const { pokemon } = useContext(PokeContext)

    return (
        <div className="border border-gray-200 rounded-md p-4 flex flex-col items-center justify-center">
            <img src={pokemon.imageURL} className='h-52 brightness-0' alt="" />
            <form>
                <input type="text" placeholder='Enter Pokemon Name' className='my-4 p-1 border-b-1 border-gray-500 w-80 focus:outline-none' />
                <button className='bg-emerald-500 hover:bg-emerald-600 cursor-pointer py-1 px-4 w-80 font-semibold text-white rounded-md'>Submit Answer</button>
            </form>
        </div>
    )
}

export default PokeCard

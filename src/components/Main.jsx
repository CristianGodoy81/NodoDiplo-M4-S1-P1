import { useState } from "react"

function Main() {

    const [mostrar, setMostrar] = useState(false)
    const servicios = [
        "Programacion",
        "Base de datos",
        "Robotica",
        "Office"
    ]

    return (
        <main className="p-10 text-center">
            <h2 className="text-3xl font-bold mb-6">Nuestros cursos</h2>
            
            {/* Lista dinamica */}
            <ul className="mb-6">
                {servicios.map((servicio, index)=>{
                    return (
                        <li key={index} className="p-2">
                            {servicio}
                        </li>
                    )
                })}
            </ul>

            <button onClick={()=>{setMostrar(!mostrar)}} className="bg-blue-500 text-white px-4 py-2 rounded">
                Ver mas
            </button>

            {/* Renderizado condicional */}
            {mostrar && (
                <p className="mt-4">
                    No hay mas
                </p>
            )}

        </main>
    )

}

export default Main
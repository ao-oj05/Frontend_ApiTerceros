"use client"

import { useState } from "react"
import { getBarcelonaPlayers } from "../services/api.service"
import { Player } from "../types/player"

export default function Home() {

    const [players, setPlayers] = useState<Player[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const loadPlayers = async () => {

        setLoading(true)
        setError("")

        try {

            const data = await getBarcelonaPlayers()
            setPlayers(data)

        } catch (err) {

            setError(err instanceof Error ? err.message : "No se pudieron cargar los jugadores")

        } finally {

            setLoading(false)

        }

    }

    return (

        <main className="p-10">

            <h1 className="text-3xl font-bold mb-6">
                FC Barcelona Players
            </h1>

            <button
                onClick={loadPlayers}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Cargar Jugadores
            </button>

            {loading && <p className="mt-4">Cargando jugadores...</p>}

            {error && <p className="text-red-500 mt-4">{error}</p>}

            <div className="grid grid-cols-4 gap-6 mt-6">

                {players.map((player) => (

                    <div
                        key={player.idPlayer}
                        className="border rounded-lg p-4 shadow"
                    >

                        {(player.strThumb && player.strThumb !== "null") ? (
                            <img
                                src={player.strThumb}
                                alt={player.strPlayer}
                                className="w-full rounded object-cover aspect-[3/4]"
                            />
                        ) : (
                            <div className="w-full aspect-[3/4] rounded bg-[#004d98] flex items-center justify-center text-white text-sm">
                                Sin foto
                            </div>
                        )}

                        <h2 className="font-bold mt-2">
                            {player.strPlayer}
                        </h2>

                        <p className="text-sm text-gray-600">{player.strPosition ?? "—"}</p>
                        <p className="text-sm text-gray-500">{player.strNationality ?? "—"}</p>
                        {player.dateBorn && (
                            <p className="text-xs text-gray-400 mt-1">Nacimiento: {player.dateBorn}</p>
                        )}

                    </div>

                ))}

            </div>

        </main>
    )
}
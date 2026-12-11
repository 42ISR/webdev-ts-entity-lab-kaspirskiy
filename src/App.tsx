import { EntityCard } from "./components/EntityCard"
import "./App.css"
import { api } from "./api/api"
import { useEffect, useState } from "react"
import type { IUfc } from "./types"

export default function App() {
    const [ufcs, setUfcs] = useState<IUfc[]>([])
    const [error, setError] = useState<null | string>(null)
    const [isLoading, setIsLoading] = useState(false)
    useEffect(() => {
        const load = async () => {
            setError(null)
            setIsLoading(true)
            try {
                const res = await api.getUfc()
                setUfcs(res.data)
            } catch (error) {
                console.error(error)
                setError("Что-то пошло не так")
            }finally {
                setIsLoading(false)
            }
        }
        load()
    }, [])
    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество</span>
            </header>

            <main>
                {error && <p className="error"> Ошибка: {error} </p>}
                {isLoading && <p className="hint">Загрузка…</p>}
                <p className="hint">Добавьте сущность</p>
                <div className="grid">
                    {ufcs.map(() => (
                        <EntityCard />
                    ))}
                </div>

            </main>
        </div>
    )
}

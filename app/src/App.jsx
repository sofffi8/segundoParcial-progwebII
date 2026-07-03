import LibrosSeccion from "./components/LibrosSeccion.jsx"
import SeccionTalleres from "./components/SeccionTalleres.jsx"

function App() {
    return(
        <div>
        <header>
        <h1 className="text-3xl text-center text-white bg-slate-600 font-bold mb-4">Centro cultural</h1>
        </header>

        <main>
            <LibrosSeccion/>
            <SeccionTalleres/>
        </main>
        </div>
    )
}

export default App

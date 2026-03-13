//const Header = ()=>{}
function Header() {
    return (
        <header className="bg-gray-900 text-white p-5 flex justify-between">
            <h1 className="text-2xl font-bold">NODO Tecnologico</h1>
            <nav className="flex gap-4">
                <a href="#">Inicio</a>
                <a href="#">Cursos</a>
                <a href="#">Contacto</a>
            </nav>
        </header>
    )
}

export default Header
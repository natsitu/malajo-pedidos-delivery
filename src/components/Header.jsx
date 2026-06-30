import logoMalajo from "../assets/logo_malajo_borde.png";


function Header() {
    return (
        <header className="navbar navbar-dark px-4 py-3 app-header">
            <div className="container-fluid">
            <div className="d-flex align-items-center gap-3">
                <img src={logoMalajo} alt="Logo malajo" className="logo-malajo"></img>
        <div className="header-texto">
            <h1 className="header-title mb-0 fs-4">MALAJO</h1>
            <p className="mb-0 small header-subtitle">Gestión de pedidos de Delivery</p>

        </div>
            </div>
            </div>
        </header>
    );
}

export default Header;
const Header = ({ freeSlots }) => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-3 shadow-sm sticky-top mb-3">
            <div className="container px-4">
                {/* Logo & Brand */}
                <a className="navbar-brand d-flex align-items-center" href="#">
                    <div className="bg-primary text-white rounded-3 p-2 me-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <i className="bi bi-p-square-fill fs-4"></i>
                    </div>
                    <div>
                        <span className="fw-bold fs-4 mb-0 d-block" style={{ lineHeight: 1 }}>ParkingCentral</span>
                        <small className="text-muted" style={{ fontSize: '0.7rem' }}>SMART MANAGEMENT SYSTEM</small>
                    </div>
                </a>

                {/* System Status (Visible on Desktop) */}
                <div className="ms-auto d-none d-md-flex align-items-center">
                    <div className="me-4 text-end">
                        <span className="text-muted small d-block">Statut du Serveur</span>
                        <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill">
                            <span className="dot bg-success me-1"></span> Connecté
                        </span>
                    </div>
                    <div className="border-start ps-4">
                        <span className="text-muted small d-block">Disponibilité</span>
                        <span className="fw-bold text-primary">{freeSlots} Places Libres</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};
export default Header;
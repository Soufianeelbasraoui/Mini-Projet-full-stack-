
const Footer = () => {
    return (
        <footer className="bg-white border-top py-5 mt-3">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                        <p className="mb-0 text-muted">
                            &copy; 2026 <span className="fw-bold text-dark">ParkingCentral v2.0</span>. 
                            Tous droits réservés.
                        </p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <ul className="list-inline mb-0">
                            <li className="list-inline-item me-3">
                                <a href="#" className="text-muted text-decoration-none small hover-primary">Aide</a>
                            </li>
                            <li className="list-inline-item me-3">
                                <a href="#" className="text-muted text-decoration-none small">Support Technique</a>
                            </li>
                            <li className="list-inline-item">
                                <span className="badge bg-light text-dark border fw-normal">Version Build 4.0.2</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
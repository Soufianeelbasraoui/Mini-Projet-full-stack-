import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
    const [plate, setPlate] = useState('');
    const [type, setType] = useState('Voiture');
    const [activeSessions, setActiveSessions] = useState([]);
    const totalSlots = 28;

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/parking/active');
            setActiveSessions(res.data);
            console.log(res.data)
        } catch (err) {
            console.error("Erreur API", err);
        }
    };

    const handleEntry = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:8000/api/parking/entry', {
                plate_number: plate,
                type: type
            });
            setPlate('');
            fetchData(); 
        } catch (err) {
            alert(err.response?.data?.message || "Erreur lors de l'entrée");
        }
    };

    const handleExit = async (id) => {
        if(window.confirm("Confirmer la sortie et le paiement ?")) {
            try {
                const res = await axios.post(`http://127.0.0.1:8000/api/parking/exit/${id}`);
                alert(`Reçu\n:
                     ${res.data.amount} MAD`);
                fetchData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="parking-container py-4">
            <div className="container">
       
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                      
                        <div className="card border-0 rounded-2 shadow-sm p-4 text-center">
                            <span className="text-muted small fw-bold">TOTAL PLACES</span>
                            <h2 className="fw-bold text-dark mb-0">{totalSlots}</h2>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-2 p-4 text-center">
                            <span className="text-muted small fw-bold text-uppercase">Occupées</span>
                            <h2 className="fw-bold text-warning mb-0">{activeSessions.length}</h2>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-2 p-4 text-center bg-primary text-white">
                            <span className="text-white-50 small fw-bold">DISPONIBLES</span>
                            <h2 className="fw-bold mb-0">{totalSlots - activeSessions.length}</h2>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {/* فورم تسجيل الدخول */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm p-4 h-100">
                            <h5 className="fw-bold mb-3 text-primary"><i className="bi bi-plus-circle-fill me-2"></i>Nouveau Véhicule</h5>
                            <form onSubmit={handleEntry}>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Immatriculation</label>
                                    <input 
                                        type="text" 
                                        className="form-control bg-light border-0 py-2" 
                                        placeholder="AA-123-BB"
                                        value={plate}
                                        onChange={(e) => setPlate(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold">Type</label>
                                    <select 
                                        className="form-select bg-light border-0 py-2"
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                    >
                                        <option value="Voiture">Voiture</option>
                                        <option value="Moto">Moto</option>
                                        <option value="Utilitaire">Utilitaire</option>
                                    </select>
                                </div>
                                <button className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
                                    <i className="bi bi-box-arrow-in-right me-2"></i>Enregistrer
                                </button>
                            </form>
                        </div>
                    </div>

                 
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm p-4">
                            <h5 className="fw-bold mb-4">Vue du Parking</h5>
                            <div className="d-flex flex-wrap gap-2 justify-content-center">
                                {Array.from({ length: totalSlots }).map((_, i) => {
                                    const slotNum = i + 1;
                                    const session = activeSessions.find(s => s.parking_slot_id === slotNum);
                                    return (
                                        <div 
                                            key={slotNum} 
                                            className={`slot ${session ? 'occupied' : 'free'}`}
                                            onClick={() => session && handleExit(session.id)}
                                        >
                                            {session ? session.vehicle.plate_number : `P${slotNum}`}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

               
                <div className="card border-0 shadow-sm p-4 mt-4">
                    <h5 className="fw-bold mb-4">Dernières Activités</h5>
                    <div className="table-responsive">
                        <table className="table align-middle border-light">
                            <thead className="table-light">
                                <tr className="text-muted small">
                                    <th>VÉHICULE</th>
                                    <th>TYPE</th>
                                    <th>HEURE D'ENTRÉE</th>
                                    <th className="text-end">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeSessions.map((s) => (
                                    <tr key={s.id}>
                                        <td><div className="fw-bold">{s.vehicle.plate_number}</div></td>
                                        <td><span className="badge bg-light text-dark">{s.vehicle.type}</span></td>
                                        <td>{new Date(s.entry_time).toLocaleTimeString()}</td>
                                        <td className="text-end">
                                            <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleExit(s.id)}>Sortir</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
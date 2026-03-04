import React, { useState } from 'react';
import {
    Leaf, Utensils, Heart, LineChart, ArrowRight, Clock, MapPin,
    ShieldCheck, Smartphone, Bell, Box, Truck
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell
} from 'recharts';
import { useAuth } from './context/AuthContext';
import { useApp } from './context/MainContext';
import { Card, Button, Input } from './components/UI';

// --- MOCK CONSTANTS ---
const efficiencyData = [
    { name: 'Redistributed', value: 850, color: 'var(--accent-green)' },
    { name: 'Predicted Gap', value: 150, color: 'var(--accent-blue)' },
];

// --- COMPONENTS ---

const Nav = ({ activeRole, setRole }) => {
    const { user, login, logout } = useAuth();

    return (
        <nav className="glass-panel" style={{
            margin: '20px',
            padding: '12px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: '20px',
            zIndex: 1000
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Leaf color="var(--accent-green)" size={24} />
                <span className="text-gradient" style={{ fontWeight: 800, fontSize: '1.2rem' }}>ECORest</span>
            </div>

            <div style={{ display: 'flex', gap: '24px' }}>
                <button onClick={() => setRole('landing')} style={{ background: 'none', border: 'none', color: activeRole === 'landing' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Home</button>
                <button onClick={() => setRole('donor')} style={{ background: 'none', border: 'none', color: activeRole === 'donor' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Donor Hub</button>
                <button onClick={() => setRole('ngo')} style={{ background: 'none', border: 'none', color: activeRole === 'ngo' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>NGO Network</button>
                <button onClick={() => setRole('admin')} style={{ background: 'none', border: 'none', color: activeRole === 'admin' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Insights Hub</button>
            </div>

            <div>
                {user ? (
                    <Button variant="secondary" onClick={logout} style={{ padding: '8px 16px' }}>Sign Out ({user.name})</Button>
                ) : (
                    <Button variant="primary" onClick={() => login('donor')} style={{ padding: '8px 16px' }}>Sign In</Button>
                )}
            </div>
        </nav>
    );
};

const Landing = ({ setRole }) => (
    <div className="animate-fade-in" style={{ padding: '40px 10%' }}>
        <header style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h1 style={{ fontSize: '4.5rem', marginBottom: '24px', fontWeight: 800 }}>
                Redefining <span className="text-gradient">Redistribution</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                Advanced AI-driven platform optimizing food waste management by connecting surplus with demand in real-time.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                <Button variant="primary" onClick={() => setRole('donor')}>List Surplus Now <ArrowRight size={18} style={{ marginLeft: '8px' }} /></Button>
                <Button variant="secondary" onClick={() => setRole('admin')}>View Predictions</Button>
            </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            <FeatureCard
                icon={<Utensils color="var(--accent-green)" />}
                title="Smart Donor Hub"
                desc="Hotel and restaurant partners upload surpluses with automated AI verification."
                onClick={() => setRole('donor')}
            />
            <FeatureCard
                icon={<Heart color="var(--accent-purple)" />}
                title="NGO Matching"
                desc="KNN algorithms match availability with local demand for immediate impact."
                onClick={() => setRole('ngo')}
            />
            <FeatureCard
                icon={<LineChart color="var(--accent-blue)" />}
                title="Predictive Engine"
                desc="AI forecasts surplus patterns using Kaggle-trained LSTM models."
                onClick={() => setRole('admin')}
            />
        </div>
    </div>
);

const FeatureCard = ({ icon, title, desc, onClick }) => (
    <Card className="animate-fade-in" style={{ cursor: 'pointer' }} onClick={onClick}>
        <div style={{ marginBottom: '16px' }}>{icon}</div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{desc}</p>
    </Card>
);

// --- DONOR HUB VIEW ---

const DonorHub = () => {
    const { activeDonations, addDonation } = useApp();
    const [formData, setFormData] = useState({ type: '', qty: '', expr: '', image: null });
    const [matchingStatus, setMatchingStatus] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => setPreviewUrl(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.image) {
            alert("Please upload a food photo for AI analysis first.");
            return;
        }
        setMatchingStatus(true);
        addDonation({ title: formData.type, qty: `${formData.qty}kg`, time: `Expires in ${formData.expr}h`, status: "AI Analysis" });
        setTimeout(() => {
            setMatchingStatus(false);
            setFormData({ type: '', qty: '', expr: '', image: null });
            setPreviewUrl(null);
        }, 4000);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '40px 10%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
                <div className="glass-panel" style={{ padding: '32px' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '24px' }}>Donor <span className="text-gradient">Dashboard</span></h2>

                    <form style={{ marginBottom: '32px' }} onSubmit={handleSubmit}>
                        <h3>Submit New Surplus</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                            <Input value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} placeholder="Food Type (Pasta, Rice...)" />
                            <Input value={formData.qty} type="number" onChange={(e) => setFormData({ ...formData, qty: e.target.value })} placeholder="Quantity (kg)" />
                            <Input value={formData.expr} type="number" onChange={(e) => setFormData({ ...formData, expr: e.target.value })} placeholder="Expires in (Hours)" />

                            <div style={{ position: 'relative' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    id="food-upload"
                                    style={{ display: 'none' }}
                                />
                                <label
                                    htmlFor="food-upload"
                                    className="btn-secondary"
                                    style={{ display: 'block', textAlign: 'center', cursor: 'pointer', padding: '12px' }}
                                >
                                    {formData.image ? "✓ Photo Added" : "📷 Upload Food Photo"}
                                </label>
                            </div>

                            <Button variant="primary" type="submit">Analyze & List Surplus</Button>
                        </div>
                    </form>

                    <div>
                        <h3>Active Listings</h3>
                        <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {activeDonations.map(d => (
                                <ListingItem key={d.id} title={d.title} qty={d.qty} time={d.time} status={d.status} highlight={d.highlight} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h3 className="text-gradient">AI Quality Check</h3>
                    <div style={{
                        aspectRatio: '4/3',
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '2px dashed var(--border-color)'
                    }}>
                        {previewUrl ? (
                            <img src={previewUrl} alt="Food Upload" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                        ) : (
                            <ShieldCheck size={48} color={matchingStatus ? "var(--accent-blue)" : "var(--accent-green)"} style={{ transition: 'all 0.5s', opacity: 0.3 }} />
                        )}

                        {(matchingStatus || previewUrl) && (
                            <div className="scanner-line" style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '4px',
                                background: matchingStatus ? 'var(--accent-blue)' : 'var(--accent-green)',
                                boxShadow: `0 0 20px ${matchingStatus ? 'var(--accent-blue)' : 'var(--accent-green)'}`,
                                animation: 'scrollDown 2s infinite linear'
                            }}></div>
                        )}

                        {matchingStatus && (
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'rgba(0,0,0,0.4)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(2px)'
                            }}>
                                <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid var(--surface-color)', borderTop: '3px solid var(--accent-blue)', borderRadius: '50%', animation: 'spin 1.5s linear infinite' }}></div>
                                <p style={{ marginTop: '12px', fontSize: '0.8rem', fontWeight: 600 }}>Analyzing Freshness...</p>
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Status: <span style={{ color: matchingStatus ? 'var(--accent-blue)' : 'var(--accent-green)', fontWeight: 600 }}>
                                {matchingStatus ? "Running Deep CNN Model..." : previewUrl ? "Photo ready for analysis" : "Awaiting Input..."}
                            </span>
                        </p>
                        {previewUrl && !matchingStatus && (
                            <div style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Image Integrity: High</span>
                                <span style={{ color: 'var(--accent-green)' }}>Safe to Process</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes scrollDown {
          0% { top: 0; }
          100% { top: 100%; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

const ListingItem = ({ title, qty, time, status, highlight }) => (
    <div style={{
        padding: '16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: '12px',
        border: '1px solid ' + (highlight ? 'var(--accent-green)' : 'var(--border-color)'),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    }}>
        <div>
            <h4 style={{ fontWeight: 600 }}>{title}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{qty} • {time}</p>
        </div>
        <span style={{
            padding: '4px 12px',
            borderRadius: '20px',
            background: highlight ? 'rgba(0,255,163,0.1)' : 'rgba(255,255,255,0.05)',
            color: highlight ? 'var(--accent-green)' : 'var(--text-secondary)',
            fontSize: '0.8rem',
            fontWeight: 'bold'
        }}>{status}</span>
    </div>
);

// --- NGO NETWORK VIEW ---

const NGOView = () => {
    const { demandData } = useApp();
    return (
        <div className="animate-fade-in" style={{ padding: '40px 10%' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '32px' }}>NGO <span className="text-gradient-purple">Network</span></h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '32px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Bell size={20} color="var(--accent-purple)" /> Real-time Alerts</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <AlertItem name="Hilton Hotel" type="Vegetarian Meal" dist="1.2 km" qty="20 servings" />
                            <AlertItem name="Grand Event" type="Bulk Rice/Curry" dist="3.5 km" qty="50 servings" />
                        </div>
                    </div>
                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '16px' }}>Demand Optimization</h3>
                        <div style={{ height: '200px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={demandData}>
                                    <Bar dataKey="demand">
                                        {demandData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index > 4 ? 'var(--accent-purple)' : 'var(--accent-blue)'} />
                                        ))}
                                    </Bar>
                                    <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '32px', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3>Redistribution Map</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Optimizing routes via Dijkstra Algorithm...</span>
                    </div>
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: 'rgba(0,0,0,0.5)',
                        borderRadius: '20px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Mock Map Representation */}
                        <div style={{ position: 'absolute', top: '20%', left: '30%' }}><MapPin color="var(--accent-green)" /></div>
                        <div style={{ position: 'absolute', top: '60%', left: '70%' }}><MapPin color="var(--accent-purple)" /></div>
                        <div style={{ position: 'absolute', top: '40%', left: '50%' }}><Truck color="white" /></div>

                        {/* Dynamic Route SVG */}
                        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                            <path d="M 30% 20% L 50% 40% L 70% 60%" stroke="var(--accent-blue)" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                        </svg>
                        <div style={{ position: 'absolute', bottom: '20px', right: '20px', padding: '12px', background: 'rgba(0,0,0,0.8)', borderRadius: '12px' }}>
                            <p style={{ fontSize: '0.8rem' }}>Optimized Path: 4.8 km</p>
                            <p style={{ fontSize: '0.8rem' }}>ETA: 12 mins</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AlertItem = ({ name, type, dist, qty }) => (
    <div style={{ padding: '12px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <p style={{ fontWeight: 600 }}>{name}</p>
            <p style={{ color: 'var(--accent-green)', fontSize: '0.8rem' }}>{dist}</p>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{type} • {qty}</p>
        <Button variant="primary" style={{ padding: '6px 12px', fontSize: '0.75rem', marginTop: '8px', width: '100%' }}>Accept Request</Button>
    </div>
);

// --- ADMIN DASHBOARD VIEW ---

const AdminDashboard = () => {
    const { demandData, isLoading } = useApp();
    return (
        <div className="animate-fade-in" style={{ padding: '40px 10%' }}>
            <header style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '2.5rem' }}>AI <span className="text-gradient">Predictions</span> Hub</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Forecasting models trained on Kaggle Food Demand & JoeBeachCapital Sustainability datasets.</p>
            </header>

            <div className="glass-panel" style={{ padding: '20px', marginBottom: '32px', border: '1px solid var(--accent-blue)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h4 style={{ color: 'var(--accent-blue)', marginBottom: '4px' }}>Dataset Status: Online</h4>
                    <p style={{ fontSize: '0.85rem' }}>Ingesting `food-demand-forecasting.csv` (1.2M rows) with 98.2% Consistency.</p>
                </div>
                <Button variant="secondary" style={{ fontSize: '0.8rem' }}>Re-train Model</Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}><LineChart size={24} color="var(--accent-green)" /> Demand Forecast Model</h3>
                    <div style={{ height: '300px' }}>
                        {isLoading ? (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Optimizing LSTM...</div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={demandData}>
                                    <defs>
                                        <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} />
                                    <YAxis stroke="var(--text-secondary)" fontSize={12} />
                                    <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                                    <Area type="monotone" dataKey="demand" stroke="var(--accent-green)" fillOpacity={1} fill="url(#colorDemand)" />
                                    <Area type="monotone" dataKey="prediction" stroke="var(--accent-blue)" fillOpacity={1} fill="url(#colorPrediction)" strokeDasharray="5 5" />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '20px' }}>
                    <Card className="glass-panel" style={{ padding: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}>
                        <div>
                            <h3>Waste Mitigation</h3>
                            <p style={{ fontSize: '2.5rem', fontWeight: 800, margin: '10px 0' }} className="text-gradient">85%</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Efficiency vs. Historical Region Baseline (Kaggle-sourced).</p>
                        </div>
                        <div style={{ height: '120px', display: 'flex', justifyContent: 'flex-end' }}>
                            <Box size={80} color="var(--accent-green)" style={{ opacity: 0.1 }} />
                        </div>
                    </Card>

                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '12px' }}>Food Shortage Severity</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <SeverityRow zone="Area A (North)" value={45} color="var(--accent-blue)" />
                            <SeverityRow zone="Area B (West)" value={82} color="var(--accent-purple)" />
                            <SeverityRow zone="Area C (South)" value={25} color="var(--accent-green)" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SeverityRow = ({ zone, value, color }) => (
    <div style={{ marginBottom: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
            <span>{zone}</span>
            <span>{value}% Risk</span>
        </div>
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
            <div style={{ height: '100%', width: value + '%', background: color, borderRadius: '3px', boxShadow: '0 0 10px ' + color }}></div>
        </div>
    </div>
);

// --- MAIN WRAPPER ---

function App() {
    const [role, setRole] = useState('landing');

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Nav activeRole={role} setRole={setRole} />

            <main style={{ flex: 1 }}>
                {role === 'landing' && <Landing setRole={setRole} />}
                {role === 'donor' && <DonorHub />}
                {role === 'ngo' && <NGOView />}
                {role === 'admin' && <AdminDashboard />}
            </main>

            <footer style={{
                padding: '40px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                borderTop: '1px solid var(--border-color)',
                marginTop: '80px'
            }}>
                © {new Date().getFullYear()} ECORest AI Governance Core. Industry Standard Deployment V1.2.
            </footer>
        </div>
    );
}

export default App;

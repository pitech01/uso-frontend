
import { Github, Twitter, Linkedin, Disc } from 'lucide-react';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">

                    <div className="footer-col">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'linear-gradient(to top right, var(--brand-primary), var(--accent-purple))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontWeight: 'bold', color: 'white', fontSize: '0.75rem' }}>USO</span>
                            </div>
                            <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'white' }}>Universal Solana Orchestrator</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '24rem' }}>
                            The developer-first platform for automating and orchestrating Solana transactions at scale.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[Github, Twitter, Linkedin, Disc].map((Icon, i) => (
                                <a key={i} href="#" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', transition: 'background 0.2s, color 0.2s' }} className="social-link">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Product</h4>
                        <ul className="footer-links">
                            {['Features', 'Integrations', 'Pricing', 'Changelog', 'Docs'].map(item => (
                                <li key={item}>
                                    <a href="#">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <ul className="footer-links">
                            {['Community', 'Contact', 'DPA', 'Terms of Service'].map(item => (
                                <li key={item}>
                                    <a href="#">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            {['About', 'Blog', 'Careers', 'Brand'].map(item => (
                                <li key={item}>
                                    <a href="#">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Universal Solana Orchestrator. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
                        <span>All Systems Operational</span>
                    </div>
                </div>
            </div>
            <style>{`
                .social-link:hover {
                    background: rgba(255,255,255,0.1) !important;
                    color: white !important;
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;

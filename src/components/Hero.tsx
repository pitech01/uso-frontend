import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section ref={containerRef} className="hero">
            {/* Background Elements */}
            <div className="hero-bg-glow" />
            <div className="hero-grid" />

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Badge */}
                    <div className="hero-badge">
                        <span style={{ display: 'block', width: 8, height: 8, borderRadius: '50%', background: 'var(--brand-light)' }}></span>
                        <span>v2.0 Now Available</span>
                    </div>

                    {/* Headline */}
                    <h1 className="hero-title">
                        Orchestrate the <br />
                        <span className="text-brand-gradient">
                            Solana Ecosystem
                        </span>
                    </h1>

                    {/* Subtext */}
                    <p className="hero-subtitle">
                        Automate complex workflows, route smart transactions, and scale your infrastructure with the developer-first orchestration layer for Solana.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="btn btn-primary">
                            Start Orchestrating
                            <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-secondary">
                            <Terminal size={20} style={{ color: 'var(--text-muted)' }} />
                            View Documentation
                        </button>
                    </div>

                    {/* Code Snippet Preview (Small) */}
                    <motion.div
                        style={{ y: y1, opacity: useTransform(scrollY, [0, 300], [1, 0]), marginTop: '5rem', maxWidth: '900px', marginLeft: 'auto', marginRight: 'auto' }}
                        className="code-preview"
                    >
                        <div className="terminal-header">
                            <div className="flex gap-2">
                                <div className="terminal-dot dot-red" />
                                <div className="terminal-dot dot-yellow" />
                                <div className="terminal-dot dot-green" />
                            </div>
                            <div style={{ marginLeft: '1rem', fontSize: '0.8rem', color: '#666' }}>orchestrator.ts</div>
                        </div>
                        <div className="terminal-body text-left">
                            <div style={{ color: 'var(--brand-light)' }}>import <span style={{ color: 'white' }}>{`{ Orchestrator }`}</span> from <span style={{ color: '#4ade80' }}>'@uso/sdk'</span>;</div>
                            <div style={{ color: '#666', marginTop: '0.5rem' }}>// Initialize the orchestrator</div>
                            <div style={{ color: 'white' }}>const <span style={{ color: '#a855f7' }}>uso</span> = new <span style={{ color: '#eab308' }}>Orchestrator</span>({`{ network: 'mainnet-beta' }`});</div>
                            <div style={{ color: '#666', marginTop: '1rem' }}>// Execute a complex workflow</div>
                            <div style={{ color: '#a855f7' }}>await <span style={{ color: 'white' }}>uso.execute</span>({`{`}</div>
                            <div style={{ paddingLeft: '1rem', color: 'var(--brand-light)' }}>intent: <span style={{ color: '#4ade80' }}>'swap-and-stake'</span>,</div>
                            <div style={{ paddingLeft: '1rem', color: 'var(--brand-light)' }}>params: {`{ token: 'SOL', amount: 100 }`}</div>
                            <div style={{ color: 'white' }}>{`});`}</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

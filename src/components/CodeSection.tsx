
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const CodeSection = () => {
    return (
        <section className="features" style={{ background: '#050505', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                {/* Left Side: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="hero-badge" style={{ display: 'inline-flex', marginBottom: '1.5rem', background: 'rgba(99,102,241,0.1)', borderColor: 'rgba(99,102,241,0.2)', color: 'var(--brand-light)' }}>
                        Developer Experience
                    </div>
                    <h2 className="text-5xl font-bold text-white mb-6" style={{ fontSize: '3rem', lineHeight: 1.2 }}>
                        Orchestrate with <span style={{ color: 'var(--brand-light)' }}>Code</span>, Not Clicks
                    </h2>
                    <p className="text-muted text-lg mb-8 leading-relaxed" style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>
                        Our SDK abstracts away the complexities of Solana's account model and instruction building. Focus on your business logic, not boilerplate.
                    </p>

                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Type-safe implementations', 'Automatic retry logic', 'Gas optimization', 'Zero-config local environment'].map((item, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e5e5e5' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Check size={12} color="#4ade80" />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Right Side: Code Window */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ position: 'relative' }}
                >
                    <div style={{ position: 'absolute', inset: -4, background: 'linear-gradient(to right, #4f46e5, #9333ea)', borderRadius: '12px', opacity: 0.2, filter: 'blur(8px)', zIndex: 0 }} />
                    <div className="code-preview" style={{ position: 'relative', zIndex: 1, background: '#0f0f0f' }}>
                        <div className="terminal-header" style={{ background: 'rgba(255,255,255,0.03)' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <div className="terminal-dot dot-red" />
                                <div className="terminal-dot dot-yellow" />
                                <div className="terminal-dot dot-green" />
                            </div>
                            <span style={{ marginLeft: 'auto', marginRight: 'auto', fontSize: '12px', color: '#666' }}>workflow.ts</span>
                        </div>
                        <div className="terminal-body" style={{ lineHeight: 1.8 }}>
                            <div style={{ color: 'var(--brand-light)' }}>const <span style={{ color: 'white' }}>initWorkflow</span> = <span style={{ color: '#a855f7' }}>async</span> () ={`>`} {`{`}</div>
                            <div style={{ paddingLeft: '1rem', color: '#666' }}>// Connect to Solana Devnet</div>
                            <div style={{ paddingLeft: '1rem', color: 'white' }}>const <span style={{ color: '#eab308' }}>connection</span> = <span style={{ color: '#a855f7' }}>new</span> Connection(<span style={{ color: '#4ade80' }}>"https://api.devnet.solana.com"</span>);</div>
                            <br />
                            <div style={{ paddingLeft: '1rem', color: '#666' }}>// Define your execution strategy</div>
                            <div style={{ paddingLeft: '1rem', color: 'white' }}>const <span style={{ color: '#eab308' }}>strategy</span> = <span style={{ color: '#a855f7' }}>new</span> OrchestrationStrategy({`{`}</div>
                            <div style={{ paddingLeft: '2rem', color: 'var(--brand-light)' }}>priority: <span style={{ color: 'white' }}>'high'</span>,</div>
                            <div style={{ paddingLeft: '2rem', color: 'var(--brand-light)' }}>retries: <span style={{ color: '#a855f7' }}>3</span>,</div>
                            <div style={{ paddingLeft: '2rem', color: 'var(--brand-light)' }}>parallel: <span style={{ color: '#a855f7' }}>true</span></div>
                            <div style={{ paddingLeft: '1rem', color: 'white' }}>{`});`}</div>
                            <br />
                            <div style={{ paddingLeft: '1rem', color: 'white' }}><span style={{ color: '#a855f7' }}>await</span> strategy.execute();</div>
                            <div style={{ color: 'white' }}>{`}`}</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CodeSection;

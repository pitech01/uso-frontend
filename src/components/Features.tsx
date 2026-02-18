
import { motion } from 'framer-motion';
import { Workflow, Layers, Activity, Cpu, Code, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: <Workflow size={24} color="#818cf8" />,
        title: 'Automated Workflows',
        desc: 'Chain multiple Solana instructions into single atomic transactions with our visual builder or SDK.',
    },
    {
        icon: <Layers size={24} color="#c084fc" />,
        title: 'Smart Routing',
        desc: 'Intelligent RPC routing ensures your transactions land on-chain with 99.9% success rate.',
    },
    {
        icon: <Activity size={24} color="#4ade80" />,
        title: 'Real-Time Monitoring',
        desc: 'Watch your infrastructure state changes in milliseconds with our WebSocket-first architecture.',
    },
    {
        icon: <Cpu size={24} color="#facc15" />,
        title: 'API Orchestration',
        desc: 'Unified API for all Solana programs. Stop managing 50 different SDKs.',
    },
    {
        icon: <Code size={24} color="#f87171" />,
        title: 'Developer SDK',
        desc: 'Type-safe, fully documented TypeScript SDK that gets you from zero to mainnet in minutes.',
    },
    {
        icon: <ShieldCheck size={24} color="#60a5fa" />,
        title: 'Secure Infrastructure',
        desc: 'Enterprise-grade key management and signing infrastructure with multi-sig support.',
    },
];

const Features = () => {
    return (
        <section id="features" className="features" style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.2, pointerEvents: 'none' }} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="text-gradient" style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>
                        Built for Scale
                    </h2>
                    <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto' }}>
                        Everything you need to build, deploy, and scale Solana applications without the headache.
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="card"
                        >
                            <div className="feature-icon" style={{ transition: 'transform 0.2s' }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'white', transition: 'color 0.2s' }}>
                                {feature.title}
                            </h3>
                            <p className="text-muted" style={{ lineHeight: 1.6 }}>
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
                .card:hover .feature-icon {
                    transform: scale(1.1);
                }
                .card:hover h3 {
                    color: var(--brand-light) !important;
                }
            `}</style>
        </section>
    );
};

export default Features;

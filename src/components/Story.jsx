import React from 'react';
import { motion } from 'framer-motion';

const Story = ({ onNext }) => {
    const variants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="section">
            <motion.div
                className="glass-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.3 }}
            >
                <motion.h2 className="gradient-text" variants={variants}>
                    We've had our fights...
                </motion.h2>
                <motion.p variants={variants} style={{ margin: '1rem 0' }}>
                    Arguments, misunderstandings... times when I used to be a stubborn Bear, and you were a sad Panda.
                </motion.p>
                <motion.p variants={variants}>
                    But no matter how many miles are between us, or how many silly fights we have...
                </motion.p>
                <motion.h3 variants={variants} style={{ marginTop: '2rem', color: '#FF6B8B' }}>
                    My love for you only grows stronger.
                </motion.h3>
                <motion.div variants={variants} style={{ marginTop: '2rem' }}>
                    <button className="btn" onClick={onNext}>Continue...</button>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Story;

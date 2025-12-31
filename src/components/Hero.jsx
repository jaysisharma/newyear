import React from 'react';
import { motion } from 'framer-motion';
import pandaImg from '../assets/panda.png';
import bearImg from '../assets/bear.png';

const Hero = ({ onStart }) => {
    return (
        <motion.div
            className="section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="glass-card center-flex">
                <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                    For My Panda...
                </h1>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '2rem' }}>
                    <motion.img
                        src={bearImg}
                        alt="Bear"
                        className="avatar"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    />
                    <motion.img
                        src={pandaImg}
                        alt="Panda"
                        className="avatar"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                    />
                </div>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    A little story about us...
                </p>
                <button className="btn" onClick={onStart}>
                    Open My Heart ❤️
                </button>
            </div>
        </motion.div>
    );
};

export default Hero;

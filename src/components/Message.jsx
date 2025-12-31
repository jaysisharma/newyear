import React from 'react';
import { motion } from 'framer-motion';
import pandaImg from '../assets/panda.png';
import bearImg from '../assets/bear.png';

const Message = () => {
    return (
        <div className="section">
            <motion.div
                className="glass-card center-flex"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
            >
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem' }}>Happy New Year!</h1>
                </motion.div>

                <p style={{ margin: '2rem 0', fontStyle: 'italic' }}>
                    "ki hanji"
                </p>

                <p>I love you more than words can say. <br />You are my world, my happiness, my everything.</p>

                <div style={{ display: 'flex', marginTop: '2rem', gap: '-20px' }}>
                    <motion.img
                        src={bearImg} alt="Bear" className="avatar"
                        style={{ width: '100px', height: '100px', marginRight: '-20px', zIndex: 1 }}
                    />
                    <motion.img
                        src={pandaImg} alt="Panda" className="avatar"
                        style={{ width: '100px', height: '100px', zIndex: 2 }}
                    />
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>Forever Yours, Bear 🐻</p>
            </motion.div>
        </div>
    );
};

export default Message;

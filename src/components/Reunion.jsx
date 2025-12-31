import React from 'react';
import { motion } from 'framer-motion';

const Reunion = ({ onNext }) => {
    return (
        <div className="section">
            <motion.div
                className="glass-card"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="gradient-text">Long Distance Sucks!</h2>
                <div style={{ fontSize: '3rem', margin: '1rem' }}>✈️ 🌏</div>
                <p>I know it's hard. I miss you every single second.</p>
                <br />
                <p style={{ fontWeight: 'bold' }}>But guess what?</p>
                <h3 style={{ fontSize: '2rem', margin: '1.5rem 0', color: '#FF8E53' }}>
                    We are meeting soon!
                </h3>
                <p>I can't wait to hug my Panda and never let go.</p>

                <button className="btn" style={{ marginTop: '2rem' }} onClick={onNext}>
                    One last thing...
                </button>
            </motion.div>
        </div>
    );
};

export default Reunion;

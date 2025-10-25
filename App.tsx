
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PricingPage from './pages/PricingPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <HashRouter>
                <div className="flex flex-col min-h-screen font-sans">
                    <Header />
                    <main className="flex-grow pt-20">
                        <AnimatePresence mode="wait">
                            <Routes>
                                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                                <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
                                <Route path="/pricing" element={<PageWrapper><PricingPage /></PageWrapper>} />
                                <Route path="/portfolio" element={<PageWrapper><PortfolioPage /></PageWrapper>} />
                                <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                                <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
                            </Routes>
                        </AnimatePresence>
                    </main>
                    <Footer />
                </div>
            </HashRouter>
        </ThemeProvider>
    );
};

const pageVariants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    in: {
        opacity: 1,
        y: 0,
    },
    out: {
        opacity: 0,
        y: -20,
    },
};

const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5,
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
    >
        {children}
    </motion.div>
);

export default App;

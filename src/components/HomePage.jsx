import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, TrendingUp, Globe, Shield, Users, Package, Award, ArrowRight } from 'lucide-react';

function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Sprout size={40} />,
      title: 'Empower Farmers',
      description: 'Help farmers transform raw crops into high-value products and reach global markets.'
    },
    {
      icon: <Globe size={40} />,
      title: 'Global Marketplace',
      description: 'Connect with buyers worldwide and expand your business beyond local boundaries.'
    },
    {
      icon: <TrendingUp size={40} />,
      title: 'Grow Revenue',
      description: 'Increase profits by selling value-added products with better margins.'
    }
  ];

  const stats = [
    { icon: <Users size={32} />, value: '5,000+', label: 'Active Farmers' },
    { icon: <Package size={32} />, value: '15,000+', label: 'Products Listed' },
    { icon: <Globe size={32} />, value: '50+', label: 'Countries Reached' },
    { icon: <Award size={32} />, value: '₹20L+', label: 'Revenue Generated' }
  ];

  return (
    <div className="landing">
      <style>{`
        :root {
          --primary: #2E7D32;
          --primary-dark: #1B5E20;
          --dark: #1a2e1a;
          --gray: #4a5b4a;
          --light-gray: #f9faf9;
          --shadow: rgba(0, 0, 0, 0.05);
          --shadow-lg: rgba(0, 0, 0, 0.1);
        }

        .landing {
          min-height: 100vh;
        }

        /* Navbar Styles */
        .home-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: white;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.5rem;
          font-weight: bold;
          color: #2E7D32;
        }

        .nav-buttons {
          display: flex;
          gap: 1rem;
        }

        .login-btn {
          padding: 8px 24px;
          background: transparent;
          border: 1px solid #2E7D32;
          border-radius: 40px;
          color: #2E7D32;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .login-btn:hover {
          background: #2E7D32;
          color: white;
        }

        .register-btn {
          padding: 8px 24px;
          background: #2E7D32;
          border: none;
          border-radius: 40px;
          color: white;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .register-btn:hover {
          background: #1B5E20;
          transform: translateY(-2px);
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          padding: 6rem 0;
          min-height: 600px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-text h1 {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 1.5rem;
          color: var(--dark);
        }

        .hero-text .highlight {
          color: var(--primary);
          position: relative;
        }

        .hero-text p {
          font-size: 1.25rem;
          color: var(--gray);
          margin-bottom: 2rem;
          line-height: 1.8;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 40px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          cursor: pointer;
          border: none;
          font-size: 1rem;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
        }

        .btn-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }

        .btn-outline {
          background: transparent;
          border: 2px solid var(--primary);
          color: var(--primary);
        }

        .btn-outline:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: white;
          color: var(--primary);
        }

        .btn-secondary:hover {
          background: #f5f5f5;
          transform: translateY(-2px);
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.1rem;
        }

        .hero-image img {
          width: 100%;
          height: auto;
          border-radius: 20px;
          box-shadow: 0 20px 60px var(--shadow-lg);
        }

        /* Stats Section */
        .stats-section {
          padding: 4rem 0;
          background: white;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .stat-card {
          text-align: center;
          padding: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 12px var(--shadow);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px var(--shadow-lg);
        }

        .stat-icon {
          color: var(--primary);
          display: flex;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-content {
          text-align: left;
        }

        .stat-card h3 {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--dark);
          margin-bottom: 0.5rem;
        }

        .stat-card p {
          color: var(--gray);
          font-size: 1rem;
        }

        /* Features Section */
        .features-section {
          padding: 6rem 0;
          background: var(--light-gray);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--dark);
          margin-bottom: 1rem;
        }

        .section-header p {
          font-size: 1.2rem;
          color: var(--gray);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: 0 4px 12px var(--shadow);
          transition: all 0.3s ease;
          text-align: center;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px var(--shadow-lg);
        }

        .feature-icon {
          color: var(--primary);
          margin-bottom: 1.5rem;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--dark);
          margin-bottom: 1rem;
        }

        .feature-card p {
          color: var(--gray);
          line-height: 1.7;
        }

        /* CTA Section */
        .cta-section {
          padding: 6rem 0;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
        }

        .cta-content {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .cta-content p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.95;
        }

        /* Footer */
        .footer {
          background: var(--dark);
          color: white;
          padding: 3rem 0 1.5rem;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          margin-bottom: 2rem;
        }

        .footer-brand .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          color: white;
        }

        .footer-brand .logo span {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .footer-brand p {
          color: rgba(255, 255, 255, 0.7);
        }

        .footer-links {
          display: flex;
          gap: 4rem;
        }

        .footer-links h4 {
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .footer-links a {
          display: block;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          margin-bottom: 0.5rem;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .footer-links a:hover {
          color: white;
        }

        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.6);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-text h1 {
            font-size: 2.5rem;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding: 3rem 0;
          }
          
          .hero-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .hero-text h1 {
            font-size: 2rem;
          }
          
          .hero-text p {
            font-size: 1rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .features-section,
          .cta-section {
            padding: 3rem 0;
          }
          
          .section-header h2,
          .cta-content h2 {
            font-size: 1.8rem;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>

      {/* Navbar - Only on HomePage */}
      <nav className="home-navbar">
        <div className="logo">
          <Sprout size={28} />
          <span>FarmConnect</span>
        </div>
        <div className="nav-buttons">
          <button onClick={() => navigate('/login')} className="login-btn">Login</button>
          <button onClick={() => navigate('/register')} className="register-btn">Register</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <motion.div 
              className="hero-text"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1>Empowering Farmers Through <span className="highlight">Value-Added Products</span></h1>
              <p>Transform your crops into premium products and connect with global buyers. Join the rural entrepreneurship revolution.</p>
              
              <div className="hero-buttons">
                <button onClick={() => navigate('/register')} className="btn btn-primary btn-lg">
                  Get Started <ArrowRight size={20} />
                </button>
                <button onClick={() => navigate('/login')} className="btn btn-outline btn-lg">
                  Browse Products
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              className="hero-image"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80" alt="Farmer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Why Choose FarmConnect?</h2>
            <p>A platform designed to support rural entrepreneurship and sustainable agriculture</p>
          </motion.div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Transform Your Farm Business?</h2>
            <p>Join thousands of farmers already growing their income through value-added products</p>
            <button onClick={() => navigate('/register')} className="btn btn-secondary btn-lg">
              Start Your Journey <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <Sprout size={32} />
                <span>FarmConnect</span>
              </div>
              <p>Empowering rural entrepreneurship through technology</p>
            </div>
            <div className="footer-links">
              <div>
                <h4>Platform</h4>
                <a onClick={() => navigate('/products')}>Products</a>
                <a onClick={() => navigate('/about')}>About Us</a>
              </div>
              <div>
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 FarmConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
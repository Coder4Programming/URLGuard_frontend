import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import './PublicLayout.css';

export default function PublicLayout() {
  return (
    <div className="ug-public-layout">
      <a href="#main-content" className="ug-skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="ug-public-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

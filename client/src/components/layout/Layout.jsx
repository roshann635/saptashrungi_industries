import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from '../common/ScrollToTop';
import MoodboardDrawer from '../mall/MoodboardDrawer';
import VideoTourModal from '../mall/VideoTourModal';
import SpaceConfiguratorModal from '../mall/SpaceConfiguratorModal';
import AIStylistWidget from '../mall/AIStylistWidget';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-stone text-charcoal font-body selection:bg-bronze selection:text-ivory">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MoodboardDrawer />
      <VideoTourModal />
      <SpaceConfiguratorModal />
      <AIStylistWidget />
    </div>
  );
};

export default Layout;

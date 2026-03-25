import Navbar from './components/Navbar';
import LeftColumn from './components/LeftColumn';
import MainFeed from './components/MainFeed';
import RightColumn from './components/RightColumn';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
  return (
    <>
      <Navbar />

      {/* Page Container */}
      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        {/* The Grid */}
        <div className="w3-row">
          <LeftColumn />
          <MainFeed />
          <RightColumn />
        </div>
      </div>

      <br />

      <Footer />
    </>
  );
}

export default App;


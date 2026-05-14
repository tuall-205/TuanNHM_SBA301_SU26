import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Banner from './components/Banner';
import OrchidList from './components/OrchidList';
import orchids from './data/listOrchids';

function App() {
  return (
    <>
      <Header />

      <Banner />
      
      <OrchidList orchids={orchids} />
    </>
  );
}

export default App;

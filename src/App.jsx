import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import PriceChecker from './PriceChecker';
import Layout from './Layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Use 'index' to make HomePage the default view for the "/" path */}
          <Route index element={<HomePage />} />
          
          {/* This path becomes "/price-checker" */}
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

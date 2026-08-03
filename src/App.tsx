import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Introduction from './pages/Introduction';
import Install from './pages/Install';
import Publishing from './pages/Publishing';
import Members from './pages/Members';
import Product from './pages/Product';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/introduction" element={<Introduction />} />
        <Route path="/install" element={<Install />} />
        <Route path="/publishing" element={<Publishing />} />
        <Route path="/members" element={<Members />} />
        <Route path="/product" element={<Product />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

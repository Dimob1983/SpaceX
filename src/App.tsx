import { MantineProvider } from '@mantine/core';
import './App.css';
import AppContent from './Components/AppContent';
import { CartProvider } from './Components/CartProvider';

export default function App() {
  return (
    <div className='mag'>
    <CartProvider>
      <MantineProvider>
        <AppContent />
      </MantineProvider>
    </CartProvider>
    </div>
  );
}



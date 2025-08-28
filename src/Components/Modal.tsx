import { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) {
    console.error("Элемент #modal-root не найден в index.html");
    return null;
  }

  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onClick={onClose} // клик по фону
    >
      <div
        style={{
          backgroundColor: '#fff',
          padding: 24,
          borderRadius: 8,
          width: 400,
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button
          style={{ position: 'absolute', top: 8, right: 8 }}
          onClick={onClose}
        >
          ✖
        </button>
      </div>
    </div>,
    modalRoot
  );
}

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modalContent, setModalContent] = useState(null);

  const openModal = useCallback((content) => {
    setModalContent(content);
  }, []);

  const closeModal = useCallback(() => {
    setModalContent(null);
  }, []);

  useEffect(() => {
    if (!modalContent) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalContent, closeModal]);

  return (
    <ModalContext.Provider value={{ isOpen: Boolean(modalContent), openModal, closeModal }}>
      {children}
      <div
        id="modal-root"
        className={`modal-overlay${modalContent ? ' active' : ''}`}
        onClick={(e) => {
          if (e.target.id === 'modal-root') closeModal();
        }}
      >
        <div className="modal-content" id="modal-body">
          {modalContent}
        </div>
      </div>
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}

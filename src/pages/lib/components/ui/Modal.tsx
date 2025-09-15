import React from "react";

const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed w-full h-[100vh] top-0 bg-black/60 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg mx-auto mt-20 relative">
        {children}
      </div>
    </div>
  );
};

export default Modal;

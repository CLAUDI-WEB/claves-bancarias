import React from 'react';

interface ValidationAlertProps {
  keyName: string;
  cause: string;
  onClose: () => void;
}

const ValidationAlert: React.FC<ValidationAlertProps> = ({ keyName, cause, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(0,0,0,0.25)' }}>
    <div className="bg-white dark:bg-[#1a2233] border-2 border-red-400 rounded-xl p-6 max-w-sm w-full shadow-xl flex flex-col items-center">
      <h4 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">Error de validación</h4>
      <div className="mb-2 w-full text-center">
        <span className="font-bold text-gray-700 dark:text-gray-200">Nombre:</span>
        <span className="font-semibold text-blue-800 dark:text-blue-300 ml-2">{keyName}</span>
      </div>
      <div className="mb-4 w-full text-center">
        <span className="font-bold text-red-700 dark:text-red-300">Causa:</span>
        <span className="text-red-600 dark:text-red-300 ml-2">{cause}</span>
      </div>
      <button
        onClick={onClose}
        className="mt-2 px-6 py-2 rounded-lg bg-red-600 text-white font-bold hover:bg-red-700 transition"
      >
        Cerrar
      </button>
    </div>
  </div>
);

export default ValidationAlert;

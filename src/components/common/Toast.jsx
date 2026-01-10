import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useEffect } from "react";

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  
// Toast message for success and failure events
  return (
    <div className={`fixed bottom-6 right-6 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg animate-slide-up ${
      type === 'success' ? 'bg-green-600' : 'bg-red-600'
    } text-white z-50`}>
      {type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
      <span className="font-medium">{message}</span>
    </div>
  );
};
export default Toast
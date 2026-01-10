import { Loader2 } from "lucide-react";
// loader spinner
const Loader = ({ size = 40 }) => (
  <div className="flex justify-center items-center py-16">
    <Loader2 className="animate-spin text-gray-400" size={size} />
  </div>
);

export default Loader
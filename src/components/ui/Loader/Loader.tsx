import { LOADER } from "@/constants/images";
import './Loader.css'
const Loader = () => {
  return (
    <div className="loader-overlay">
      <img src={LOADER} alt="Loading..." className="loader-icon" />
    </div>
  );
};

export default Loader;

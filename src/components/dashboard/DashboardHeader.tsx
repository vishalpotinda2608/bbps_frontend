import {
  BHARAT_BIZZ,
  BHARAT_CONNECT,
  LOGOUT,
  MENU,
  MENU_BAR,
  NOTIFICATION_BAR,
  // USER_ICON
} from "@/constants/images";
import { useAppDispatch } from "@/store/hooks";
import { setNewUser } from "@/store/slices/loginSlice";
import { Link, useNavigate } from "react-router-dom";
const DashboardHeader = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(setNewUser({ isNewUser: null }));
    navigate("/")
  };

  return (
    <div
      style={{ marginTop: -1 }}
      className="flex items-center px-4 py-3 justify-between fixed top-0 left-0 w-full h-[65px] bg-[#13666B] z-30"
    >
      <div className="flex items-center">
        <Link to="/profile">
          <img src={MENU} style={{ height: "30px" }} />
        </Link>
        <div className="ml-4">
          <img
            src={BHARAT_BIZZ}
            alt="Bharat Connect Logo"
            className="h-7 w-auto"
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
      <div className="flex items-center">
        <Link to="/notification">
          <img src={NOTIFICATION_BAR} style={{ height: "30px" }} />
        </Link>
        {/* <Link to="/login"> */}
        <img
          src={LOGOUT}
          className="ml-2"
          style={{ height: "30px" }}
          onClick={handleLogout}
        />
        {/* </Link> */}
      </div>
    </div>
  );
};

export default DashboardHeader;

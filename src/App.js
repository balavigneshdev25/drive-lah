import Navbar from "./components/navbar/navbar";
import "./App.scss";
import SubscrptionComp from "./components/pageComponents/subscriptionComp/subscription";
import DevicesComp from "./components/pageComponents/deviceComp/devices";
import SidebarMenu from "./components/pageComponents/sideBarComp/sideBar";
import { useSelector, useDispatch } from "react-redux";
import { setMenu } from "./redux/menuSlice";
import MobileMenuDropdown from "./components/pageComponents/sideBarComp/mobileDropDown";

function App() {
  const subscription = useSelector((state) => state.subscription);
  const selectedMenu = useSelector((state) => state.menu.selectedMenu);
  const dispatch = useDispatch();


  const isNextEnabled =
    subscription.plan &&
    Object.keys(subscription.plan).length > 0 &&
    subscription.addons &&
    subscription.addons !== "" &&
    !subscription.cardError;

  return (
    <div className="app-wrapper">
      <Navbar />
      <MobileMenuDropdown />
      <div className="setup-container">
        <div className="inner-layout">
          <div className="sidebar-wrapper">
            <SidebarMenu />
          </div>

          <div className="content-area">
            {selectedMenu === "subscription" && <SubscrptionComp />}
            {selectedMenu === "device" && <DevicesComp />}
          </div>
        </div>
      </div>
      <div className="footer">
        <button
          onClick={() => {
            dispatch(setMenu("device"));
          }}
          className={`next-btn ${!isNextEnabled && "disabled-btn"}`}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;

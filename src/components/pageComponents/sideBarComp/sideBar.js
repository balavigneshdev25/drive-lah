import "./sideBar.scss";
import { useDispatch, useSelector } from "react-redux";
import { isSubscriptionCompleted } from "../../../redux/selectors/subscriptionSelectors";
import SideBarData from "../../../data/pageData.json";
import Check from "../../../assets/icons/check.png";
import { setMenu } from "../../../redux/menuSlice";

export default function SidebarMenu() {
  const subscriptionCompleted = useSelector(isSubscriptionCompleted);
  const { SideBarList } = SideBarData;

   const dispatch = useDispatch();

   const selected = useSelector((state) => state.menu.selectedMenu);


  return (
    <div className="sidebar">
      {SideBarList?.map((item) => {
        const isDeviceMenu = item === "device";
        const isDisable = item === "easy access";

        const isDisabledDevice = isDeviceMenu && !subscriptionCompleted;

        const isClickable =
          item === "subscription" ||
          (item === "device" && subscriptionCompleted);

        return (
          <div
            className={`sidebar-item 
              ${selected === item ? "active" : ""} 
              ${!isClickable ? "inactive" : ""} 
              ${(isDisabledDevice || isDisable) ? "disableMenu" : ""}
            `}
            onClick={isClickable ? () => dispatch(setMenu(item)) : undefined}
          >
            <p>{item}</p>

            {!isDisabledDevice && !isDisable && selected !== item && (
              <img
                src={Check}
                alt="check"
                height="20"
                width="20"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

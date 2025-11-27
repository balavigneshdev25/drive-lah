import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setMenu } from "../../../redux/menuSlice";
import "./mobileDropDown.scss";
import menuList from "../../../data/pageData.json";

function MobileMenuDropdown() {
  const dispatch = useDispatch();

  const selectedMenu = useSelector((state) => state.menu.selectedMenu);
  const subscription = useSelector((state) => state.subscription);

  const subscriptionCompleted =
    subscription.plan &&
    Object.keys(subscription.plan).length > 0 &&
    subscription.addons &&
    subscription.addons !== "" &&
    !subscription.cardError;

  const isDisabled = (item) => {
    if (item === "easy access") return true; 
    if (item === "device" && !subscriptionCompleted) return true; 
    if (item !== "subscription" && item !== "device") return true;
    return false;
  };

  return (
    <div className="mobile-dropdown">
      <select
        value={selectedMenu}
        onChange={(e) => {
          const value = e.target.value;
          if (!isDisabled(value)) {
            dispatch(setMenu(value));
          }
        }}
        className="mobile-select"
      >
        {menuList?.SideBarList?.map((item) => (
          <option
            key={item}
            value={item}
            disabled={isDisabled(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default MobileMenuDropdown;

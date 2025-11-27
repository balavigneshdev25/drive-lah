import React, { useEffect } from "react";
import "./subscription.scss";
import PageData from "../../../data/pageData.json";
import LocationIcn from "../../../assets/icons/plan-icons/location.png";
import LockIcn from "../../../assets/icons/plan-icons/lock.png";
import meterIcn from "../../../assets/icons/plan-icons/meter.png";
import { useDispatch, useSelector } from "react-redux";
import {
  setPlan,
  setAddons,
  setCardDetails,
} from "../../../redux/subscriptionSlice";
import CardDetails from "./cardComponent";

function SubscrptionComp() {
  const { PlanList, AddOns } = PageData;

  const dispatch = useDispatch();
  const selectedPlan = useSelector((state) => state.subscription.plan);
  const selectedAddon = useSelector((state) => state.subscription.addons);

  const visibleAddOns = AddOns.filter((addon) =>
    addon.visible.includes(selectedPlan?.planName)
  );

  useEffect(() => {
    const allowedValues = visibleAddOns.map((item) => item.value);

    if (!allowedValues.includes(selectedAddon)) {
      dispatch(setAddons(""));
    }
    if (selectedPlan.planName === "Just mates") {
      dispatch(setCardDetails({}));
    }
  }, [selectedPlan]);

  return (
    <div className="subscrption-area">
      <div className="header-content">
        <h1>Subscription Plan</h1>
        <p>Select the ideal subscription plan for your listing.</p>
      </div>
      <div className="border-line"></div>

      <div className="plan-section">
        <h3>Select your plan</h3>
        <div className="plan-list">
          {PlanList &&
            PlanList?.map((plan, index) => {
              const { planName, GPS, keyHandOver, mileage, price } = plan;
              return (
                <div
                  key={index}
                  className={`plan-box ${
                    selectedPlan?.planName === planName ? "active-plan" : ""
                  }`}
                  onClick={() => dispatch(setPlan(plan))}
                >
                  <h3>{planName}</h3>
                  <div className="plan-details">
                    <img
                      src={LocationIcn}
                      alt="location"
                      loading="lazy"
                      height={"12px"}
                      width={"10px"}
                    />
                    <p>{GPS}</p>
                  </div>
                  <div className="plan-details">
                    <img
                      src={meterIcn}
                      alt="meter"
                      loading="lazy"
                      height={"12px"}
                      width={"12px"}
                    />
                    <p>{mileage}</p>
                  </div>
                  <div className="plan-details">
                    <img
                      src={LockIcn}
                      alt="lock"
                      loading="lazy"
                      height={"12px"}
                      width={"10px"}
                    />
                    <p>{keyHandOver}</p>
                  </div>
                  <div className="price">
                    <p>{price !== "free" ? `$${price}` : "Free"}</p>
                    {price !== "free" && <span>/month</span>}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {selectedPlan.planName && <div className="border-line"></div>}
      {selectedPlan.planName && (
        <div className="add-on-section">
          <h3>Select add-ons for your subscription</h3>
          <div className="add-on-list">
            {AddOns &&
              AddOns?.map((Addon, index) => {
                const planName = selectedPlan.planName;
                const isVisible = Addon.visible.includes(planName);

                if (!isVisible) return null;
                return (
                  <div
                    key={index}
                    className="add-on-box"
                    onClick={() => dispatch(setAddons(Addon.value))}
                  >
                    {Addon.status === "comming soon" && (
                      <span className="coming-badge">Coming Soon</span>
                    )}
                    <p>{Addon?.value}</p>
                    <input
                      type="radio"
                      class="custom-radio"
                      name="option"
                      checked={selectedAddon === Addon?.value}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      )}
      {(selectedPlan?.planName && selectedPlan.planName !== "Just mates") && (
        <div className="border-line"></div>
      )}
      {(selectedPlan?.planName && selectedPlan.planName !== "Just mates") && <CardDetails />}
      <div className="border-line"></div>

      <div className="subscription-footer">
        <p>
          Learn more about the plans here - {" "}
          <span>What is the right plan for me?</span>
        </p>
        <p>
          {" "}
          You will be able to switch between plans easily later as well. Speak
          to our host success team if you need any clarifications.
        </p>
      </div>
    </div>
  );
}

export default SubscrptionComp;

import "./cardDetails.scss";
import { useDispatch, useSelector } from "react-redux";
import { setCardDetails, setCardError } from "../../../redux/subscriptionSlice";
import { useEffect } from "react";

const CardDetails = () => {
  const dispatch = useDispatch();
  const debitCard = useSelector((state) => state.subscription.cardDetails);
  const cardError = useSelector((state) => state.subscription.cardError);

  const { cardNumber, expiry, cvc } = debitCard;
  const isCardFilled = Object.keys(debitCard).length > 0;

  const handleChange = (field, value) => {
    dispatch(setCardDetails({ [field]: value }));
  };

  useEffect(() => {
    const isValid =
      cardNumber?.trim().length === 16 &&
      expiry?.trim().length === 5 &&
      cvc?.trim().length === 3;

    dispatch(setCardError(!isValid));
  }, [cardNumber, expiry, cvc]);

  return (
    <div className="card-details-container">
      <h3>Add card details</h3>

      <div className="card-input-wrapper">
        <span className="icon">💳</span>

        <input
          type="text"
          placeholder="1234 5678 1234 5678"
          maxLength="16"
          value={cardNumber}
          onChange={(e) => {
            const value = e.target.value;
            const onlyNumbers = value.replace(/\D/g, "");
            handleChange("cardNumber", onlyNumbers);
          }}
        />

        <input
          type="text"
          placeholder="MM/YY"
          className="small-input"
          maxLength="5"
          value={expiry}
          onChange={(e) => {
            let value = e.target.value;
            value = value.replace(/\D/g, "");

            let month = value.slice(0, 2);
            if (month.length === 1) {
              if (parseInt(month) > 1) month = "0" + month;
            }
            if (month.length === 2) {
              const num = parseInt(month);
              if (num < 1) month = "01";
              if (num > 12) month = "12";
            }
            value = month + value.slice(2);
            if (value.length > 2) {
              value = value.slice(0, 2) + "/" + value.slice(2, 4);
            }

            handleChange("expiry", value);
          }}
        />

        <input
          type="text"
          placeholder="CVC"
          className="small-input"
          maxLength="3"
          value={cvc}
          onChange={(e) => {
            const value = e.target.value;
            const onlyNumbers = value.replace(/\D/g, "");
            handleChange("cvc", onlyNumbers);
          }}
        />
      </div>

      {isCardFilled && cardError && (
        <p className="error-text"> Please Enter Valid Card Details</p>
      )}

      <p className="note">
        You will not be charged right now. Subscription will only start once
        your listing is published and live.
      </p>
    </div>
  );
};

export default CardDetails;

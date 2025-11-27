export const isSubscriptionCompleted = (state) => {
  const {
    plan,
    addons,
    cardDetails,
    cardError,
    hasUnlockedDevice,
  } = state.subscription;

  if (hasUnlockedDevice) return true;

  const isPlanFilled = Object.keys(plan)?.length > 0;
  const isAddonsFilled = addons && addons.length > 0;

  const isCardFilled =
    cardDetails?.cardNumber &&
    cardDetails?.expiry &&
    cardDetails?.cvc;

  const subscriptionCompleted =
    isPlanFilled && isAddonsFilled && isCardFilled && !cardError;

  return subscriptionCompleted;
};

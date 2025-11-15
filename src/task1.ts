interface TotalPriceParams {
  price: number;
  discount: number;
  isInstallment: boolean;
  months: number;
}

const totalPrice = ({
  price,
  discount,
  isInstallment,
  months,
}: TotalPriceParams): number => {
  const priceWithDiscount = price - (price * discount) / 100;

  if (!isInstallment) {
    return priceWithDiscount;
  }

  return priceWithDiscount / months;
};

const price = totalPrice({
  price: 100000,
  discount: 25,
  isInstallment: true,
  months: 12,
});

console.log(price);

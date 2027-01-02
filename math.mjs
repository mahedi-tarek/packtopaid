export function number(text, whole = false) {
  const value = String(text)
    .trim()
    .replace(/[০-৯]/g, (c) => String(c.charCodeAt(0) - 0x9e6));
  if (
    !/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/.test(
      value,
    )
  )
    return null;
  const n = Number(value.replaceAll(",", ""));
  return n <= 1e10 && (!whole || Number.isInteger(n)) ? n : null;
}
export const formulas = {
  "cod-return-loss": ([count, send, back, pack, damage]) => [
    count * (send + back + pack + damage),
    send + back + pack + damage,
  ],
  "courier-charge": ([cash, fee, weight, rate, other]) => {
    if (rate > 100) return "percent";
    const total = fee + weight + (cash * rate) / 100 + other;
    return [total, cash - total];
  },
  "facebook-ads-profit": ([sales, goods, delivery, returns, ads, other]) => [
    sales - goods - delivery - returns - ads - other,
    ads ? sales / ads : null,
  ],
  "delivery-success": ([done, returned, pending]) => [
    done + returned ? (100 * done) / (done + returned) : null,
    done + returned,
    pending,
  ],
  "break-even-roas": ([revenue, goods, shipping, other]) => {
    const margin = revenue - goods - shipping - other;
    return [margin > 0 ? revenue / margin : null, margin];
  },
};

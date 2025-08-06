
function calculateDiscount(price, customerType, isHoliday) {
    let discount = 0;
    if (price >= 5000) {
        if (customerType === "Regular") {
            discount = 0.05;
        } else if (customerType === "Member") {
            discount = 0.10;
        } else if (customerType === "VIP") {
            discount = 0.20;
            if (isHoliday) {
                discount += 0.05;
            }
        }
    }
    return price * (1 - discount);
}
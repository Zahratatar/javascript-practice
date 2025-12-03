let totalPrice = 200

let shippingCost

if (totalPrice < 100) {
    shippingCost = 20
} else if (totalPrice >= 100 && totalPrice <= 200) {
    shippingCost = 10
} else {
    shippingCost = 0
}

console.log(" هزینه ارسال: " , shippingCost , " تومان ")

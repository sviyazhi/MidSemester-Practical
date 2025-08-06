
const customer = {
  orderId: "ORD-2025-004",
    delivery: { delivery: "Courier" },
}
};
console.log(post);



//class object
class Customer {
  constructor(orderId, delivery) {
    this.orderId = orderId;
    this.delivery = delivery;
  }
}

const Customer1 = new Customer("ORD-2025-004", { delivery: "Courier" });
console.log(Customer1.orderId, Customer1.delivery);

//function constructor
function PostConstructor(orderId, delivery) {
  this.orderId = orderId;
  this.delivery = delivery;
}

const post3 = new PostConstructor("ORD-2025-00456", { delivery: "Courier" });
 console.log(post3.orderId, post3.delivery);
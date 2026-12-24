import {
  findCustomer,
  findOrder,
  findProduct,
  getCustomerOrders,
} from "./src/data/store";

console.log(await findCustomer("C-001"));
console.log(await findProduct("P-101"));
console.log(await findOrder("1042"));
console.log(await getCustomerOrders("C-002"));

namespace db;

using { cuid, managed } from '@sap/cds/common';

// --------------------
// Products
// --------------------
entity Products :  managed {
    key ID : Integer;
    name        : String(100);
    description : String(255);
    price       : Decimal(10,2);
    stock       : Integer;
    category    : String(50);       // new field for filtering
    imageURL    : String(255);      // new field for displaying images
    rating      : Decimal(2,1);     // optional rating
}

// --------------------
// Customers
// --------------------
entity Customers : cuid, managed {
    name             : String(100);
    email            : String(100);
    phoneNumber      : String(20);  // new field
    address          : String(255);
    loyaltyPoints    : Integer;      // optional
    membershipLevel  : String(50);  // optional
}

// --------------------
// Orders
// --------------------
entity Orders : cuid, managed {
    customer        : Association to Customers;  // one customer per order
    orderDate       : DateTime @cds.on.insert : $now;
    totalAmount     : Decimal(10,2);
    status          : String(20);   // new field: Pending, Shipped, Delivered
    paymentMethod   : String(50);   // new field: Credit Card, PayPal
    shippingAddress : String(255);  // new field
}

// --------------------
// OrderItems
// --------------------
entity OrderItems : cuid, managed {
    order     : Association to Orders;
    product   : Association to Products;
    quantity  : Integer;
    unitPrice : Decimal(10,2);
}

// --------------------
// OrderSummary View with computed totalPrice
// --------------------
view OrderSummary as
  select from OrderItems
    join Orders   on Orders.ID = OrderItems.ID
    join Products on Products.ID = OrderItems.ID
    join Customers on Customers.ID = Orders.ID
  {
    OrderItems.ID        as OrderItemID,
    Customers.name       as CustomerName,
    Products.name        as ProductName,
    Orders.orderDate     as OrderDate,
    Orders.status        as Status,
    OrderItems.quantity  as Quantity,
    OrderItems.unitPrice as UnitPrice,
    (OrderItems.quantity * OrderItems.unitPrice) as TotalPrice,
    Orders.totalAmount   as TotalOrderAmount
  };

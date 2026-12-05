db.products.insertMany([
  {
    _id: "product-1",
    name: "Laptop Pro 14",
    price: 1499,
    categories: [{ id: "computers", name: "Ordinateurs" }],
    stock: { quantity: 12, reserved: 3, warehouse: "PAR" },
    variants: [
      { color: "black", price: 1499, stock: 0 },
      { color: "silver", price: 1899, stock: 12 }
    ]
  },
  {
    _id: "product-2",
    name: "Clavier mécanique",
    price: 129,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 50 },
    variants: [{ color: "black", price: 129, stock: 50 }]
  },
  {
    _id: "product-3",
    name: "Souris verticale",
    price: 59,
    categories: [
      { id: "accessories", name: "Accessoires" },
      { id: "ergonomics", name: "Ergonomie" }
    ],
    stock: { quantity: 30 }
  },
  {
    _id: "product-4",
    name: "Support écran",
    price: 45,
    categories: [{ id: "ergonomics", name: "Ergonomie" }],
    stock: { quantity: 20 }
  },
  {
    _id: "product-5",
    name: "Câble USB-C",
    price: 15,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 19 }
  },
  {
    _id: "product-6",
    name: "Station d'accueil",
    price: 99,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 20 },
    variants: [{ color: "grey", price: 1600, stock: 1 }]
  }
]);

db.commands.insertMany([
  {
    _id: "command-1",
    customer: { id: "customer-1", name: "Alice Martin" },
    status: "paid",
    createdAt: new Date("2026-09-01T00:00:00Z"),
    lines: [
      { productId: "product-1", categoryId: "computers", quantity: 1, unitPrice: 1499 },
      { productId: "product-2", categoryId: "accessories", quantity: 3, unitPrice: 129 },
      { productId: "product-3", categoryId: "accessories", quantity: 2, unitPrice: 59 }
    ]
  },
  {
    _id: "command-2",
    customer: { id: "customer-2", name: "Nassim Bernard" },
    status: "paid",
    createdAt: new Date("2026-09-02T14:30:00Z"),
    lines: [
      { productId: "product-2", categoryId: "accessories", quantity: 2, unitPrice: 129 },
      { productId: "product-4", categoryId: "ergonomics", quantity: 4, unitPrice: 45 },
      { productId: "product-5", categoryId: "accessories", quantity: 6, unitPrice: 15 }
    ]
  },
  {
    _id: "command-3",
    customer: { id: "customer-1", name: "Alice Martin" },
    status: "paid",
    createdAt: new Date("2026-08-31T23:59:59Z"),
    lines: [
      { productId: "product-6", categoryId: "accessories", quantity: 3, unitPrice: 99 }
    ]
  },
  {
    _id: "command-4",
    customer: { id: "customer-2", name: "Nassim Bernard" },
    status: "pending",
    createdAt: new Date("2026-09-03T08:30:00Z"),
    lines: [
      { productId: "product-1", categoryId: "computers", quantity: 10, unitPrice: 1499 }
    ]
  }
]);

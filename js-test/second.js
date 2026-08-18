let input =[

{ name: "Laptop", category: "Electronics", stock: 50, pricePerUnit: 1000 },

{ name: "Phone", category: "Electronics", stock: 150, pricePerUnit: 500 },

{ name: "T-shirt", category: "Clothing", stock: 40, pricePerUnit: 20 },

{ name: "Jeans", category: "Clothing", stock: 90, pricePerUnit: 40 },

{ name: "Watch", category: "Accessories", stock: 70, pricePerUnit: 150 } ]

let items = input.filter((item)=> item.stock < 100);



console.log(items)
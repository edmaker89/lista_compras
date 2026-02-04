const defaultItems = [
  // ===== CARNES =====
  { name: "Carne moída", category: "Carnes", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Filé de frango", category: "Carnes", qty: 3, suggested: 3, price: 0, done: false },
  { name: "Carne de porco", category: "Carnes", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Linguiça", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Coxinha da asa", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Asinha de frango", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Kit feijoada", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Empanados", category: "Carnes", qty: 10, suggested: 10, price: 0, done: false },
  { name: "Filé de sassami", category: "Carnes", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Mini chicken", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Mandioca", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Costela", category: "Carnes", qty: 1, suggested: 1, price: 0, done: false },

  // ===== MERCEARIA =====
  { name: "Extrato de tomate", category: "Mercearia", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Ovos", category: "Mercearia", qty: 12, suggested: 12, price: 0, done: false },
  { name: "Farinha de trigo", category: "Mercearia", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Creme de leite", category: "Mercearia", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Molho de tomate", category: "Mercearia", qty: 3, suggested: 3, price: 0, done: false },
  { name: "Café", category: "Mercearia", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Macarrão", category: "Mercearia", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Miojo de tomate", category: "Mercearia", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Óleo", category: "Mercearia", qty: 2, suggested: 2, price: 0, done: false },
  { name: "Azeitona", category: "Mercearia", qty: 1, suggested: 1, price: 0, done: false },

  // ===== FRIOS =====
  { name: "Presunto", category: "Frios", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Mussarela", category: "Frios", qty: 1, suggested: 1, price: 0, done: false },

  // ===== HORTIFRUTI =====
  { name: "Cebola", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Tomate", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Tomate cereja", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Cenoura", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Pimenta de cheiro", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Limão", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Alho", category: "Hortifruti", qty: 1, suggested: 1, price: 0, done: false },

  // ===== TEMPEROS =====
  { name: "Maionese (boa)", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Maionese (ruim)", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Ketchup", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Molho de pimenta", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Margarina", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Pimenta-do-reino", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Pimenta calabresa", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Chimichurri", category: "Temperos", qty: 1, suggested: 1, price: 0, done: false },

  // ===== HIGIENE =====
  { name: "Sabonete", category: "Higiene", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Desodorante", category: "Higiene", qty: 2, suggested: 2, price: 0, done: false },

  // ===== LIMPEZA =====
  { name: "Detergente", category: "Limpeza", qty: 8, suggested: 8, price: 0, done: false },
  { name: "Sabão em pó", category: "Limpeza", qty: 1, suggested: 1, price: 0, done: false },
  { name: "Saco de lixo", category: "Limpeza", qty: 1, suggested: 1, price: 0, done: false }
];
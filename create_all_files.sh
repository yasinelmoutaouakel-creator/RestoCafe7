#!/bin/bash

cd /home/claude/restocafe-full-app

# ============= FICHIER 1: Traductions =============
cat > src/i18n/translations.js << 'EOF1'
export const translations = {
  ar: {
    dashboard: "لوحة التحكم", tables: "الطاولات", orders: "الطلبات",
    newOrder: "طلب جديد", myOrders: "طلباتي", drinksQueue: "طلبات المشروبات",
    kitchenQueue: "طلبات المطبخ", payment: "الدفع", transactions: "المعاملات",
    logout: "تسجيل الخروج", welcome: "مرحباً", total: "الإجمالي",
    empty: "شاغرة", occupied: "مشغولة", reserved: "محجوزة",
    pending: "قيد الانتظار", ready: "جاهز", username: "اسم المستخدم",
    password: "كلمة المرور", login: "تسجيل الدخول",
  },
  fr: {
    dashboard: "Tableau de bord", tables: "Tables", orders: "Commandes",
    newOrder: "Nouvelle commande", myOrders: "Mes commandes", drinksQueue: "File boissons",
    kitchenQueue: "File cuisine", payment: "Paiement", transactions: "Transactions",
    logout: "Déconnexion", welcome: "Bienvenue", total: "Total",
    empty: "Vide", occupied: "Occupée", reserved: "Réservée",
    pending: "En attente", ready: "Prêt", username: "Nom d'utilisateur",
    password: "Mot de passe", login: "Connexion",
  }
};
EOF1

# ============= FICHIER 2: Data complet =============
cat > src/data/initialData.js << 'EOF2'
export const ROLES = {
  SUPERADMIN: 'superadmin', SERVEUR: 'serveur', BARISTA: 'barista',
  CUISINIER: 'cuisinier', CAISSIER: 'caissier'
};

export const TABLE_STATUS = {
  EMPTY: 'empty', OCCUPIED: 'occupied', RESERVED: 'reserved'
};

export const ORDER_STATUS = {
  PENDING: 'pending', IN_PREPARATION: 'in_preparation', READY: 'ready',
  DELIVERED: 'delivered', PAID: 'paid', VALIDATED: 'validated'
};

export const initialUsers = [
  { id: 1, username: 'superadmin', password: 'admin123', name: 'Admin', role: ROLES.SUPERADMIN },
  { id: 2, username: 'serveur1', password: 'serveur123', name: 'Fatima', role: ROLES.SERVEUR },
  { id: 3, username: 'barista1', password: 'barista123', name: 'Youssef', role: ROLES.BARISTA },
  { id: 4, username: 'cuisinier1', password: 'cuisinier123', name: 'Mohamed', role: ROLES.CUISINIER },
  { id: 5, username: 'caissier1', password: 'caissier123', name: 'Nadia', role: ROLES.CAISSIER },
];

export const initialTables = [
  { id: 1, number: 1, capacity: 4, status: TABLE_STATUS.EMPTY },
  { id: 2, number: 2, capacity: 2, status: TABLE_STATUS.OCCUPIED },
  { id: 3, number: 3, capacity: 6, status: TABLE_STATUS.RESERVED },
  { id: 4, number: 4, capacity: 4, status: TABLE_STATUS.EMPTY },
  { id: 5, number: 5, capacity: 8, status: TABLE_STATUS.OCCUPIED },
  { id: 6, number: 6, capacity: 2, status: TABLE_STATUS.EMPTY },
];

export const initialProducts = [
  { id: 1, name: 'Café', nameAr: 'قهوة', category: 'boissons', price: 12, targetRole: ROLES.BARISTA },
  { id: 2, name: 'Cappuccino', nameAr: 'كابتشينو', category: 'boissons', price: 18, targetRole: ROLES.BARISTA },
  { id: 3, name: 'Jus Orange', nameAr: 'عصير برتقال', category: 'jus', price: 15, targetRole: ROLES.BARISTA },
  { id: 4, name: 'Tajine', nameAr: 'طاجين', category: 'plats', price: 55, targetRole: ROLES.CUISINIER },
  { id: 5, name: 'Couscous', nameAr: 'كسكس', category: 'plats', price: 60, targetRole: ROLES.CUISINIER },
  { id: 6, name: 'Pizza', nameAr: 'بيتزا', category: 'plats', price: 55, targetRole: ROLES.CUISINIER },
];

export const currency = { code: 'MAD', symbol: 'DH' };
export const formatPrice = (price) => `${parseFloat(price).toFixed(2)} DH`;

export const getData = (key) => {
  const stored = localStorage.getItem(`app_${key}`);
  return stored ? JSON.parse(stored) : null;
};

export const saveData = (key, data) => {
  localStorage.setItem(`app_${key}`, JSON.stringify(data));
};
EOF2

echo "✅ Data et traductions créés!"

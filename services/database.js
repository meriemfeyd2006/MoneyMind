
import * as SQLite from 'expo-sqlite';

let db = null;

export const initDB = async () => {

  if (!db) {
    db = await SQLite.openDatabaseAsync('moneymind.db');
  }

  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS utilisateurs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      prenom TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS montants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      utilisateur_id INTEGER NOT NULL,
      montant_total REAL NOT NULL,
      mois INTEGER NOT NULL,
      annee INTEGER NOT NULL,

      FOREIGN KEY (utilisateur_id)
      REFERENCES utilisateurs(id)
      ON DELETE CASCADE
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL UNIQUE,
      description TEXT
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      montant_id INTEGER NOT NULL,
      categorie_id INTEGER NOT NULL,
      montant_budget REAL NOT NULL,

      FOREIGN KEY (montant_id)
      REFERENCES montants(id)
      ON DELETE CASCADE,

      FOREIGN KEY (categorie_id)
      REFERENCES categories(id)
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      utilisateur_id INTEGER NOT NULL,
      budget_id INTEGER,
      titre TEXT NOT NULL,
      montant REAL NOT NULL,
      type TEXT NOT NULL,
      date TEXT NOT NULL,

      FOREIGN KEY (utilisateur_id)
      REFERENCES utilisateurs(id)
      ON DELETE CASCADE,

      FOREIGN KEY (budget_id)
      REFERENCES budgets(id)
      ON DELETE SET NULL
    );
  `);

  const categories = [
    'Alimentation',
    'Transport',
    'Shopping',
    'Santé',
    'Loisirs',
    'Factures',
    'Épargne',
    'Autres'
  ];

  for (const categorie of categories) {
    await db.runAsync(
      'INSERT OR IGNORE INTO categories (nom) VALUES (?)',
      [categorie]
    );
  }

};


export const addUtilisateur = async (nom, prenom, email, password) => {

  return await db.runAsync(
    `INSERT INTO utilisateurs (nom, prenom, email, password)
     VALUES (?, ?, ?, ?)`,
    [nom, prenom, email, password]
  );

};

export const getUtilisateurs = async () => {

  return await db.getAllAsync(
    'SELECT id, nom, prenom, email FROM utilisateurs'
  );

};

export const loginUtilisateur = async (email, password) => {

  return await db.getFirstAsync(
    `SELECT * FROM utilisateurs
     WHERE email = ? AND password = ?`,
    [email, password]
  );

};


export const addMontant = async (
  utilisateur_id,
  montant_total,
  mois,
  annee
) => {

  return await db.runAsync(
    `INSERT INTO montants
     (utilisateur_id, montant_total, mois, annee)
     VALUES (?, ?, ?, ?)`,
    [utilisateur_id, montant_total, mois, annee]
  );

};

export const getMontants = async () => {

  return await db.getAllAsync(
    'SELECT * FROM montants ORDER BY id DESC'
  );

};


export const getCategories = async () => {

  return await db.getAllAsync(
    'SELECT * FROM categories ORDER BY nom'
  );

};


export const addBudget = async (
  montant_id,
  categorie_id,
  montant_budget
) => {

  return await db.runAsync(
    `INSERT INTO budgets
     (montant_id, categorie_id, montant_budget)
     VALUES (?, ?, ?)`,
    [montant_id, categorie_id, montant_budget]
  );

};

export const getBudgets = async () => {

  return await db.getAllAsync(`
    SELECT
      budgets.id,
      budgets.montant_budget,
      categories.nom AS categorie
    FROM budgets
    JOIN categories
      ON budgets.categorie_id = categories.id
    ORDER BY budgets.id DESC
  `);

};


export const addTransaction = async (
  utilisateur_id,
  budget_id,
  titre,
  montant,
  type,
  date
) => {

  return await db.runAsync(
    `INSERT INTO transactions
     (utilisateur_id, budget_id, titre, montant, type, date)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [utilisateur_id, budget_id, titre, montant, type, date]
  );

};

export const getTransactions = async () => {

  return await db.getAllAsync(
    'SELECT * FROM transactions ORDER BY id DESC'
  );

};

export const getTransactionsUtilisateur = async (utilisateur_id) => {

  return await db.getAllAsync(
    `SELECT * FROM transactions
     WHERE utilisateur_id = ?
     ORDER BY id DESC`,
    [utilisateur_id]
  );

};

export const deleteTransaction = async (id) => {

  return await db.runAsync(
    'DELETE FROM transactions WHERE id = ?',
    [id]
  );

};

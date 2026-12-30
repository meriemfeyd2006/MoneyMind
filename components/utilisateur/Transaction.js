import React, { useCallback, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import {
  addTransaction,
  deleteTransaction,
  getTransactionsUtilisateur
} from '../../services/database';

export default function Transaction({ utilisateur, titre, setTitre, montant, setMontant, type, setType, categorie, setCategorie, transactions, setTransactions }) {

  const chargerTransactions = useCallback(async () => {
    const resultats = await getTransactionsUtilisateur(utilisateur.id);
    setTransactions(resultats);
  }, [utilisateur.id, setTransactions]);

  useEffect(() => {
    chargerTransactions().catch((error) => {
      console.error('Impossible de charger les transactions.', error);
      Alert.alert('Erreur', 'Impossible de charger les transactions.');
    });
  }, [chargerTransactions]);

  const ajouterTransaction = async () => {

  // Vérifier les champs
  if (titre === '' || montant === '' || categorie === '') {
    Alert.alert('Erreur', 'Remplissez tous les champs');
    return;
  }

  // Vérifier le montant
  if (isNaN(Number(montant)) || Number(montant) <= 0) {
    Alert.alert('Erreur', 'Montant invalide');
    return;
  }

  try {

    // Enregistrer dans SQLite
    await addTransaction(
      utilisateur.id,
      null,
      titre,
      Number(montant),
      type,
      new Date().toISOString()
    );

    // Vider les champs
    setTitre('');
    setMontant('');
    setCategorie('');

    await chargerTransactions();

    Alert.alert('Succès', 'Transaction ajoutée');

  } catch (error) {

    Alert.alert('Erreur', 'Impossible d’ajouter la transaction');

    console.error(error);

  }
};

  const supprimerTransaction = async (id) => {
    try {
      await deleteTransaction(id);
      await chargerTransactions();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de supprimer la transaction.');
      console.error(error);
    }
  };


  return (

    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.title}>Mes transactions</Text>

      <View style={styles.form}>

        <Text style={[styles.label, styles.firstLabel]}>Titre</Text>

        <TextInput
          style={styles.input}
          placeholder="Exemple : Achat alimentaire"
          placeholderTextColor={COLORS.muted}
          selectionColor={COLORS.primary}
          value={titre}
          onChangeText={setTitre}
        />

        <Text style={styles.label}>Montant (DH)</Text>

        <TextInput
          style={[styles.input, styles.amountInput]}
          placeholder="Exemple : 120"
          placeholderTextColor={COLORS.muted}
          selectionColor={COLORS.primary}
          keyboardType="numeric"
          value={montant}
          onChangeText={setMontant}
        />

        <Text style={styles.label}>Catégorie</Text>

        <TextInput
          style={styles.input}
          placeholder="Exemple : Alimentation"
          placeholderTextColor={COLORS.muted}
          selectionColor={COLORS.primary}
          value={categorie}
          onChangeText={setCategorie}
        />

        <Text style={styles.label}>Type de transaction</Text>

        <View style={styles.segment}>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: type === 'Dépense' }}
            style={({ pressed }) => [
              styles.segmentButton,
              type === 'Dépense' && styles.segmentExpense,
              pressed && styles.pressed
            ]}
            onPress={() => setType('Dépense')}
          >
            <Text style={[styles.segmentText, type === 'Dépense' && styles.whiteText]}>
              Dépense
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: type === 'Revenu' }}
            style={({ pressed }) => [
              styles.segmentButton,
              type === 'Revenu' && styles.segmentIncome,
              pressed && styles.pressed
            ]}
            onPress={() => setType('Revenu')}
          >
            <Text style={[styles.segmentText, type === 'Revenu' && styles.whiteText]}>
              Revenu
            </Text>
          </Pressable>

        </View>

        <Text style={styles.selected}>
          Type choisi : {type}
        </Text>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={ajouterTransaction}
        >
          <Text style={styles.addButtonText}>Ajouter</Text>
        </Pressable>

      </View>

      <Text style={styles.subtitle}>
        Historique des transactions
      </Text>

      {transactions.map((item) => (

        <View
          style={[styles.card, item.type === 'Revenu' ? styles.cardIncome : styles.cardExpense]}
          key={item.id}
        >

          <View style={styles.cardInfo}>
            <Text style={styles.transactionTitle}>
              {item.titre}
            </Text>

            <Text style={styles.category}>
              {item.categorie}
            </Text>

            <Text style={[styles.amount, item.type === 'Revenu' ? styles.incomeText : styles.expenseText]}>
              {item.type} : {item.montant} DH
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
            onPress={() => supprimerTransaction(item.id)}
          >
            <Text style={styles.deleteText}>Supprimer</Text>
          </Pressable>

        </View>

      ))}

      {transactions.length === 0 && (
        <Text style={styles.empty}>Aucune transaction pour le moment.</Text>
      )}

    </ScrollView>
  );
}

const COLORS = {
  primary: '#1B7545',
  dark: '#193D2A',
  background: '#F5F8F6',
  white: '#FFFFFF',
  soft: '#E8F1EC',
  border: '#D5E2DA',
  muted: '#718278',
  danger: '#B83A32',
  dangerSoft: '#FBEDEC'
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  content: {
    padding: 20,
    paddingBottom: 40
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.dark,
    marginBottom: 18
  },

  form: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 7,
    marginTop: 16
  },

  firstLabel: {
    marginTop: 0
  },

  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 50,
    borderRadius: 12,
    fontSize: 16,
    color: COLORS.dark
  },

  amountInput: {
    fontSize: 20,
    fontWeight: '700'
  },

  segment: {
    flexDirection: 'row',
    backgroundColor: COLORS.soft,
    borderRadius: 14,
    padding: 4
  },

  segmentButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center'
  },

  segmentExpense: {
    backgroundColor: COLORS.danger
  },

  segmentIncome: {
    backgroundColor: COLORS.primary
  },

  segmentText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.dark
  },

  whiteText: {
    color: COLORS.white
  },

  selected: {
    marginTop: 8,
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center'
  },

  addButton: {
    marginTop: 18,
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4
  },

  addButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700'
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }]
  },

  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 30,
    marginBottom: 14,
    color: COLORS.dark
  },

  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },

  cardIncome: {
    borderLeftColor: COLORS.primary
  },

  cardExpense: {
    borderLeftColor: COLORS.danger
  },

  cardInfo: {
    flex: 1,
    marginRight: 12
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 3
  },

  category: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 6
  },

  amount: {
    fontSize: 15,
    fontWeight: '700'
  },

  incomeText: {
    color: COLORS.primary
  },

  expenseText: {
    color: COLORS.danger
  },

  deleteButton: {
    minHeight: 40,
    paddingHorizontal: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F0CFCC',
    backgroundColor: COLORS.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center'
  },

  deleteText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '700'
  },

  empty: {
    textAlign: 'center',
    color: COLORS.muted,
    padding: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: 14
  }

});
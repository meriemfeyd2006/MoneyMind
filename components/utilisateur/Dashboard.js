import React from 'react';

import {
  Text,
  Button,
  View,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function Dashboard({
  deconnexion,
  utilisateur,
  setTransactions,
  transactions = [],
  allerAjouter,
  mantant,
  setMontant,
  titre,
  setTitre, 
  type,
  setType,
  categorie,
  setCategorie
}) {

  
  let revenus = 0;
  let depenses = 0;

  transactions.map(function(item){

      if(item.type === 'Revenu'){
          revenus = revenus + Number(item.montant);
      }
      else {
          depenses = depenses + Number(item.montant)
      }
    })

  

  let solde = revenus - depenses;

  let dernieres = [];

  transactions.map((t, i) => {
    if (i >= transactions.length - 3) {
      dernieres.push(t);
    } else {
      
    }
  });

dernieres.reverse();


  return (

    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.MoneyMind}>MoneyMind</Text>

      <Text style={styles.Bonjour}>
        Bonjour, {utilisateur.prenom} {utilisateur.nom}
      </Text>

      <Text style={styles.email}>
        {utilisateur.email}
      </Text>

      <View style={styles.soldeCarte}>

        <Text style={styles.soldeLabel}>Solde actuel</Text>

        <Text style={styles.solde}>
          {solde} DH
        </Text>

        <View style={styles.resume}>

          <View style={styles.resumeBloc}>
            <Text style={[styles.resumeTexte, styles.revenu]}>
              Revenus : {revenus} DH
            </Text>
          </View>

          <View style={styles.resumeBloc}>
            <Text style={[styles.resumeTexte, styles.depense]}>
              Dépenses : {depenses} DH
            </Text>
          </View>

        </View>

      </View>

      
      <View style={styles.boutonAjouter}>
        <Button
          title="Ajouter une transaction"
          color="#1B7545"
          onPress={allerAjouter}
        />
      </View>

      <Text style={styles.sousTitre}>
        Dernières transactions
      </Text>

      {dernieres.length === 0 ? (

        <Text style={styles.vide}>Aucune transaction pour le moment.</Text>

      ) : (

        dernieres.map((item) => (

          <View
            style={[styles.carte, item.type === 'Revenu' ? styles.carteRevenu : styles.carteDepense]}
            key={item.id}
          >

            <Text style={styles.titre}>
              {item.titre}
            </Text>

            <Text style={styles.categorie}>{item.categorie}</Text>

            <Text style={[styles.montant, item.type === 'Revenu' ? styles.revenu : styles.depense]}>
              {item.type} : {item.montant} DH
            </Text>

          </View>

        ))

      )}

     
      <View style={styles.deconnexion}>
        <Button
          title="Déconnexion"
          color="#5F6F65"
          onPress={deconnexion}
        />
      </View>

    </ScrollView>

  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8F6'
  },

  content: {
    padding: 20,
    paddingBottom: 48
  },

  MoneyMind: {
    color: '#1B7545',
    fontSize: 28,
    fontWeight: '800'
  },

  Bonjour: {
    color: '#193D2A',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 20
  },

  email: {
    color: '#718278',
    marginTop: 4
  },

  soldeCarte: {
    backgroundColor: '#193D2A',
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    marginBottom: 16,
    shadowColor: '#193D2A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 5
  },

  soldeLabel: {
    color: '#C5D9CD',
    fontSize: 14
  },

  solde: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 18
  },

  resume: {
    flexDirection: 'row',
    gap: 10
  },

  resumeBloc: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12
  },

  resumeTexte: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 20
  },

  boutonAjouter: { borderRadius: 14, overflow: 'hidden', backgroundColor: '#E8F1EC' },

  sousTitre: {
    color: '#193D2A',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 30,
    marginBottom: 14
  },

  carte: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderLeftWidth: 4,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#193D2A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },

  carteRevenu: {
    borderLeftColor: '#1B7545'
  },

  carteDepense: {
    borderLeftColor: '#B83A32'
  },

  titre: {
    color: '#193D2A',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3
  },

  categorie: {
    color: '#718278',
    fontSize: 13,
    marginBottom: 6
  },

  montant: {
    fontSize: 15,
    fontWeight: '700'
  },

  revenu: {
    color: '#1B7545'
  },

  depense: {
    color: '#B83A32'
  },

  vide: {
    textAlign: 'center',
    color: '#718278',
    padding: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D5E2DA',
    borderRadius: 14
  },

  deconnexion: { marginTop: 28, borderRadius: 14, overflow: 'hidden', backgroundColor: '#E8EDEA' },

});
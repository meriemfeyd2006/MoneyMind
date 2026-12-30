import React from "react";

import { View, Text, Button, StyleSheet } from 'react-native';

export default function Profil({ utilisateur, deconnexion }) {
  return (
    <View style={styles.container}>

      <Text style={styles.titre}>Mon Profil</Text>

      <View style={styles.carte}>

        <View style={styles.ligne}>
          <Text style={styles.label}>Nom :</Text>
          <Text style={styles.info}>{utilisateur.nom}</Text>
        </View>

        <View style={styles.ligne}>
          <Text style={styles.label}>Prénom :</Text>
          <Text style={styles.info}>{utilisateur.prenom}</Text>
        </View>

        <View style={[styles.ligne, styles.derniereLigne]}>
          <Text style={styles.label}>Email :</Text>
          <Text style={styles.info}>{utilisateur.email}</Text>
        </View>

      </View>

      <View style={styles.bouton}>
        <Button
          title="Déconnexion"
          color="#B83A32"
          onPress={deconnexion}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F8F6',
  },
  titre: {
    fontSize: 28,
    fontWeight: '800',
    color: '#193D2A',
    marginBottom: 20,
  },
  carte: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#D5E2DA',
    shadowColor: '#193D2A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  ligne: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8F1EC',
  },
  derniereLigne: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 13,
    color: '#718278',
    marginBottom: 4,
  },
  info: {
    fontSize: 17,
    fontWeight: '600',
    color: '#193D2A',
  },
  bouton: { marginTop: 28, borderRadius: 14, overflow: 'hidden', backgroundColor: '#FBEDEC' },
  boutonTexte: {
    color: '#B83A32',
    fontSize: 16,
    fontWeight: '700',
  },});
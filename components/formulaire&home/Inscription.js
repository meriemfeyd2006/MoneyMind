import React from 'react';

import {
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  View
} from 'react-native';
import { addUtilisateur } from '../../services/database';

export default function Inscription({
  nom, setNom,
  prenom, setPrenom,
  email, setEmail,
  password, setPassword,
  confirmation, setConfirmation,
  onBack, onRegister
}) {

const data_Inscription = async () => {

  if (
    nom.trim() === '' ||
    prenom.trim() === '' ||
    email.trim() === '' ||
    password === '' ||
    confirmation === ''
  ) {
    Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    Alert.alert('Erreur', 'Email invalide.');
    return;
  }

  if (password.length < 8) {
    Alert.alert(
      'Erreur',
      'Le mot de passe doit contenir au moins 8 caractères.'
    );
    return;
  }

  if (password !== confirmation) {
    Alert.alert(
      'Erreur',
      'Les mots de passe ne correspondent pas.'
    );
    return;
  }

  try {

    await addUtilisateur(
      nom,
      prenom,
      email,
      password
    );

    Alert.alert('Succès', 'Votre compte a été créé.');

    
    onRegister();

  } catch (error) {

    Alert.alert('Erreur', 'Impossible de créer le compte.');

    console.log(error);

  }
};

  return (

    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.logo}>MoneyMind</Text>

      <Text style={styles.title}>Créer un compte</Text>

      <Text style={styles.description}>
        Rejoignez MoneyMind et gérez vos finances.
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>Nom</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre nom"
          placeholderTextColor="#718278"
          value={nom}
          onChangeText={setNom}
        />

        <Text style={styles.label}>Prénom</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre prénom"
          placeholderTextColor="#718278"
          value={prenom}
          onChangeText={setPrenom}
        />

        <Text style={styles.label}>Email</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre email"
          placeholderTextColor="#718278"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Mot de passe</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre mot de passe"
          placeholderTextColor="#718278"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>
          Confirmation du mot de passe
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Confirmez votre mot de passe"
          placeholderTextColor="#718278"
          secureTextEntry={true}
          value={confirmation}
          onChangeText={setConfirmation}
        />

        <View style={styles.button}>
          <Button
            title="Créer mon compte"
            onPress={data_Inscription}
            color="#1B7545"
          />
        </View>

      </View>

      <View style={styles.backButton}>
        <Button
          title="Retour à l'accueil"
          onPress={onBack}
          color="#718278"
        />
      </View>

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#F5F8F6',
  },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },

  logo: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B7545',
    textAlign: 'center',
    marginBottom: 18,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#193D2A',
    textAlign: 'center',
    marginBottom: 6,
  },

  description: {
    color: '#718278',
    textAlign: 'center',
    marginBottom: 22,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D5E2DA',
    padding: 18,
    shadowColor: '#193D2A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#193D2A',
    marginBottom: 7,
  },

  input: {
    height: 50,
    backgroundColor: '#F5F8F6',
    borderWidth: 1,
    borderColor: '#D5E2DA',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#193D2A',
    marginBottom: 16,
  },

  button: {
    marginTop: 6,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#E8F1EC',
  },

  backButton: {
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#E8EDEA',
  },

});
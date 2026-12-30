import React from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

export default function Connexion({ setPage, connexion, email, setEmail, password, setPassword }) {

  return (

    <View style={styles.container}>

      <Text style={styles.logo}>MoneyMind</Text>

      <Text style={styles.title}>Connexion</Text>

      <Text style={styles.description}>
        Connectez-vous à votre compte.
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>Email</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre email"
          placeholderTextColor="#718278"
          selectionColor="#1B7545"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Mot de passe</Text>

        <TextInput
          style={styles.input}
          placeholder="Entrez votre mot de passe"
          placeholderTextColor="#718278"
          selectionColor="#1B7545"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.button}>
          <Button
            title="Se connecter"
            color="#1B7545"
            onPress={connexion}
          />
        </View>

      </View>

      <View style={styles.backButton}>
        <Button
          title="Retour à l'accueil"
          color="#718278"
          onPress={() => setPage('Welcome')}
        />
      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8F6',
    justifyContent: 'center',
    padding: 22,
  },

  logo: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B7545',
    textAlign: 'center',
    marginBottom: 24,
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
    marginBottom: 26,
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
    height: 52,
    backgroundColor: '#F5F8F6',
    borderWidth: 1,
    borderColor: '#D5E2DA',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#193D2A',
    marginBottom: 18,
  },

  button: { marginTop: 6, borderRadius: 14, overflow: 'hidden', backgroundColor: '#E8F1EC' },

  backButton: { marginTop: 16, borderRadius: 14, overflow: 'hidden', backgroundColor: '#E8EDEA' },

});
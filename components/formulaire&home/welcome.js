
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Welcome({ setPage }) {

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>MoneyMind</Text>

      <Text style={styles.title}>
        Gérez votre argent intelligemment
      </Text>

      <Text style={styles.description}>
        Suivez vos revenus, contrôlez vos dépenses
        et gérez vos budgets facilement.
      </Text>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => setPage('Connexion')}
      >
        <Text style={styles.loginText}>Connexion</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerButton}
        onPress={() => setPage('Inscription')}
      >
        <Text style={styles.registerText}>Inscription</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7FAF7',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1B7545',
    textAlign: 'center',
    marginBottom: 40,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#193D2A',
    textAlign: 'center',
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 40,
  },

  loginButton: {
    backgroundColor: '#1B7545',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },

  loginText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerButton: {
    borderWidth: 1.5,
    borderColor: '#1B7545',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  registerText: {
    color: '#1B7545',
    fontSize: 16,
    fontWeight: 'bold',
  },

});

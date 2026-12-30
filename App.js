
import React, { useState,useEffect } from 'react';
import {  StyleSheet,View, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { loginUtilisateur, initDB } from './services/database';
import Inscription from './components/formulaire&home/Inscription';
import Welcome from './components/formulaire&home/welcome';
// import Dashboard from './components/utilisateur/Dashboard';
import Connexion from './components/formulaire&home/Connexion';
import AppDrawer from './Navigation/AppDrawer';


export default function App() {

  const [page, setPage] = useState('Welcome');

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');

 
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [utilisateurConnecte, setUtilisateurConnecte] = useState(null);

  const [erreur,setErreur] = useState('');
  const [afficherErreur,setAfficherErreur] = useState(false);

   const [titre, setTitre] = useState('');
    const [montant, setMontant] = useState('');
    const [type, setType] = useState('Dépense');
    const [categorie, setCategorie] = useState('');
  
    const [transactions, setTransactions] = useState([]);





  function inscription() {

    if (password !== confirmation) {

      setErreur('Erreur', 'Les mots de passe ne correspondent pas');
      setAfficherErreur(true);

    }

    else {

      const nouvelUtilisateur = {
        nom: nom,
        prenom: prenom,
        email: email,
        password: password,
      };

      setUtilisateurs([...utilisateurs, nouvelUtilisateur]);

      window.alert('Succès', 'Inscription réussie !');

      setPage('Connexion');
    }
  }





async function connexion() {

  // Rechercher le client dans SQLite
  const client = await loginUtilisateur(email, password);

  if (client) {

    window.alert('Succès', 'Connexion réussie !');

    // Enregistrer le client connecté
    setUtilisateurConnecte(client);

    setPage('Dashboard');

  } else {

    window.alert('Erreur', 'Email ou mot de passe incorrect !');

  }
}

  function deconnexion() {

    setUtilisateurConnecte(null);

    setPage('Welcome');

  }
//la base de doonnées est initialisée ici
    useEffect(() => {

    const preparerDB = async () => {
      await initDB();
      console.log('Base de données créée avec succès');
    };

    preparerDB();

  }, []);


  return (

    <View style={{ flex: 1 }}>
     
      {page === 'Welcome' && (
        <Welcome setPage={setPage} />
      )}

      {page === 'Inscription' && (
        <Inscription
          nom={nom}
          setNom={setNom}
          prenom={prenom}
          setPrenom={setPrenom}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmation={confirmation}
          setConfirmation={setConfirmation}
          onBack={() => setPage('Welcome')}
          onRegister={inscription}
        />
      )}

      {page === 'Connexion' && (
        <Connexion
          setPage={setPage}
          connexion={connexion}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
        />
      )}

      

    {afficherErreur && (
    <View style={styles.overlay}>

        <View style={styles.carteErreur}>

            <Button
                title="X"
                color="red"
                onPress={() => setAfficherErreur(false)}
                />

                <Text style={styles.titreErreur}>
                    Erreur
                </Text>

                <Text style={styles.messageErreur}>
                    {erreur}
                </Text>

            </View>

        </View>
    )}
      

      {page === 'Dashboard' && utilisateurConnecte && (

        <NavigationContainer>

          <AppDrawer
            utilisateur={utilisateurConnecte}
            deconnexion={deconnexion}
            titre={titre}
            setTitre={setTitre}
            montant={montant}
            setMontant={setMontant}
            type={type}
            setType={setType}
            categorie={categorie}
            setCategorie={setCategorie}
            transactions={transactions}
            setTransactions={setTransactions}
            allerAjouter={() => setPage('transaction')}
          />

        </NavigationContainer>

      )}

    </View>

  )}


const styles = StyleSheet.create({

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
},

    carteErreur: {
        width: '85%',
        backgroundColor: 'white',
        padding: 25,
        borderRadius: 15,
        alignItems: 'center',
        elevation: 8,
    },

    titreErreur: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'red',
        marginTop: 15,
        marginBottom: 10,
    },

    messageErreur: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
    }
});

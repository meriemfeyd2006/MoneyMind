
import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Dashboard from '../components/utilisateur/Dashboard';
import Transaction from '../components/utilisateur/Transaction';
import Budget from '../components/utilisateur/Budget';
import Profil from '../components/utilisateur/Profil';

const Tab = createBottomTabNavigator();

export default function MainTabs({ utilisateur, deconnexion, titre, setTitre, montant, setMontant, type, setType, categorie, setCategorie, transactions, setTransactions, allerAjouter }) {

    return (

        <Tab.Navigator>

            <Tab.Screen
                name="Dashboard"
                options={{ title: 'Accueil' }}
            >
                {() => <Dashboard utilisateur={utilisateur}  deconnexion={deconnexion} 
                
                transactions={transactions}
                setTransactions={setTransactions}
                allerAjouter={allerAjouter}

                />}
            </Tab.Screen>

            <Tab.Screen
                name="Transaction"
            >
                {() => <Transaction  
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
                utilisateur={utilisateur}
                
                />}
            </Tab.Screen>
            
            <Tab.Screen
                name="Budget"
                component={Budget}
            />

            <Tab.Screen
                name="Profil"
            >
                {() => (
                    <Profil
                        utilisateur={utilisateur}
                        deconnexion={deconnexion}
                    />
                )}
            </Tab.Screen>

        </Tab.Navigator>

    );

}

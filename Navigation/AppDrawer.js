
import React from 'react';

import MainTabs from './MainTbas';

export default function AppDrawer({ utilisateur, deconnexion, titre, setTitre, montant, setMontant, type, setType, categorie, setCategorie, transactions, setTransactions,allerAjouter }) {


    return(
        
    <MainTabs utilisateur={utilisateur} deconnexion={deconnexion} 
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
        allerAjouter={allerAjouter}
      />
)}

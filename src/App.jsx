import React from 'react';
import { Header } from './components/Header.jsx';
import { Balance } from './components/Balance.jsx';
import { IncomeExpenses } from './components/IncomeExpenses.jsx';
import { TransactionList } from './components/TransactionList.jsx';
import { AddTransaction } from './components/AddTransaction.jsx';

import { GlobalProvider } from './context/GlobalState.jsx';

import './App.css';

function App() {
  return (
    <GlobalProvider>
      <Header />
      <main className="container">
        <Balance />
        <IncomeExpenses />
        <TransactionList />
        <AddTransaction />
      </main>
    </GlobalProvider>
  );
}

export default App;

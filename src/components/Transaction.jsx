import React, {useContext} from 'react';
import { GlobalContext } from '../context/GlobalState.jsx';

export const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  const sign = transaction.amount < 0 ? '-' : '+';

  return (
    <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
      {transaction.text} <span>{sign}${Math.abs(transaction.amount)}</span><button type="button" aria-label={`Delete ${transaction.text}`} onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
    </li>
  )
}

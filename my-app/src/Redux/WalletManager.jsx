import React, {useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deposit, withdraw, reset } from '../Redux/store';
import './WalletManager.css';

const WalletManager = () => {
    const [amount, setAmount] = useState('');
    const balance = useSelector(state => state.balance);
    const error = useSelector(state => state.error);
    const dispatch = useDispatch();

    const handleDeposit = ()=>{
        const value = parseFloat(amount);
        if(isNaN(value) || value <=0){
            alert('Please enter a valid positive amount');
            return;
        }
        dispatch(deposit(value));
        setAmount('');
    };
    const handleWithdraw = () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
    alert('Please enter a valid positive amount');
    return;
    }
    dispatch(withdraw(value));
    setAmount('');
    };
    const handleReset = () => {
    dispatch(reset());
    setAmount('');
    };
    return (
    <div className="wallet-container">
    <div className="balance-display">
    <h2>Current Balance</h2>
    <div className="balance-amount">${balance.toFixed(2)}</div>
    </div>
    {error && <div className="error-message">{error}</div>} <div className="transaction-form">
    <input
    type="number"
    value={amount}
    onChange={(e) => setAmount(e.target.
    value)}
    placeholder="Enter amount"
    className="amount-input"
    />
    <div className="button-group">
    <button className="deposit-btn" onClick={handleDeposit}>
    Deposit
    </button>
    <button className="withdraw-btn" onClick={handleWithdraw}>
                Withdraw
    </button>
    <button className="reset-btn" onClick={handleReset}>
    Reset Wallet
    </button>
    </div>
    </div>
    </div>
    );
};
export default WalletManager;
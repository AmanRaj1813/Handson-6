import { createStore } from 'redux';

const initialState = {
    balance: 1000,
    error: null

};

export const DEPOSIT = 'DEPOSIT';
export const WITHDRAW = 'WITHDRAW';
export const RESET = 'RESET';
export const SET_ERROR = 'SET_ERROR';
export const CLEAR_ERROR = 'CLEAR_ERROR';

const walletReducer = (state = initialState, action) => {
    switch(action.type){
        case DEPOSIT:
            return {
                ...state, balance: state.balance + action.payload, error: null};
        case WITHDRAW:
            return {
                ...state, balance: state.balance - action.payload, error: null};
        case RESET:
            return {
                ...initialState};
        case SET_ERROR:
            return {
                ...state, error: action.payload};
        case CLEAR_ERROR:
            return {
                ...state, error: null};
        default:
            return state;
            }
            };
        export const store = createStore(walletReducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());
       
        export const deposit = (amount) => ({
            type: DEPOSIT,
            payload: amount
        });
        export const withdraw = (amount) => ({
            type: WITHDRAW,
            payload: amount
        });
        export const reset = () => ({
            type: RESET
        });
        export const setError = (message) => ({
            type: SET_ERROR,
            payload: message
        });
        export const clearError = ({
            type: CLEAR_ERROR
        });



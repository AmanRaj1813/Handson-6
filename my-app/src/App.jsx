import { useState } from "react";
import "./App.css";
import ToDoApp from "./ToDoApp/ToDoApp";
import { Provider } from "react-redux";
import { store } from "./Redux/store";
import FocusInput from "./useRef/focusInput";
import WalletManager from "./Redux/WalletManager";
import UserList from "./Axios/UserList";

function App() {
  return (
    <>
      <UserList />
      {/* <store />
      <Provider store={store}>
        <div className="App">
          <h1>Wallet Balance Manager</h1>
          <WalletManager />
        </div>
      </Provider> */}

      {/* <FocusInput /> */}
      {/* <ToDoApp /> */}
      {/* <h1>Test</h1> */}
    </>
  );
}

export default App;

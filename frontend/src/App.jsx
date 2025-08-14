import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store.js";
import SignUp from "./pages/Signup.jsx"
import Login from "./pages/Login.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import UserList from "./pages/UserList.jsx"

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/users" element={<UserList />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;


// pages/_app.jsx
import "../styles/global.css";
import { AuthProvider } from "../context/authContext";
import { ToastProvider } from "../components/Extra/ToastMessage";

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <ToastProvider />
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;
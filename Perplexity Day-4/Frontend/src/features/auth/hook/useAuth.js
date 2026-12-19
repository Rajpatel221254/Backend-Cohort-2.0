import { register, login, getMe } from "../services/auth.api";
import { setError, setLoading, setUser } from "../auth.slice";
import { useDispatch, useSelector } from "react-redux";

export const useAuth = () => {
  const dispatch = useDispatch();

  async function handleRegister({email,username,password}) {
      try {
        dispatch(setLoading(true));
        const response = await register({email,username,password});
    } catch (error) {
        dispatch(setError(error.message));
    } finally {
        dispatch(setLoading(false));
    }
  }

  async function handleLogin({email,password}) {
      try {
        dispatch(setLoading(true));
        const response = await login({email,password});
        dispatch(setUser(response.user));
        console.log(response);
    } catch (error) {
        dispatch(setError(error.message));
    } finally {
        dispatch(setLoading(false));
    }
  }

  async function handleGetMe() {
      try {
        dispatch(setLoading(true));
        const response = await getMe();
        dispatch(setUser(response.user));
    } catch (error) {
        dispatch(setError(error.message));
    } finally {
        dispatch(setLoading(false));
    }
  }

  return {
    handleRegister,
    handleLogin,
    handleGetMe
  }
};

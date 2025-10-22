import axios from "axios";

const AuthURL = process.env.NEXT_PUBLIC_API_URL;

const instance = axios.create({
  baseURL: AuthURL,
  timeout: 10000,
});

// Get Treatment
export const GetTreatments = async (token) => {
  try {
    const res = await instance.get("/treatment", {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    return {
      error:
        error.response?.data?.message ||
        "Error al obtener datos de las medicinas",
    };
  }
};

//Post Treatment
export const PostTreatment = async (treatmentData) => {
  try {
    const res = await instance.post("/treatment", treatmentData, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    return {
      error:
        error.response?.data?.message ||
        "Error al almacenar los datos de la medicina",
      status:
        error.response?.status ||
        "Tu sesión expiró. Por favor, vuelve a iniciar sesión.",
    };
  }
};

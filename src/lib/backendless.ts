const APP_ID = '32DD7093-95AA-4875-842D-24AB30654CF2';
const API_KEY = '936BFAD8-8AD1-4426-82F4-C07331E4D87E';
const BASE_URL = `https://api.backendless.com/${APP_ID}/${API_KEY}`;

export const registerUser = async (email: string, password: string, username: string) => {
  try {
    const res = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        name: username,
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || 'Terjadi kesalahan saat mendaftar');
    }

    return await res.json();
  } catch (err: any) {
    throw new Error(err.message);
  }
};

// Tambahkan juga fungsi login
export const loginUser = async (email: string, password: string) => {
  try {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        login: email,
        password,
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || 'Login gagal');
    }

    return await res.json();
  } catch (err: any) {
    throw new Error(err.message);
  }
};

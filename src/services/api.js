import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://192.168.1.3:3000/api';

export const registerUser = async (username, password) => {
  try {
    console.log('🔄 Attempting to register user:', username);
    console.log('📡 Sending request to:', `${BASE_URL}/auth/signup`);

    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    console.log('📥 Response status:', res.status);

    // Get response text first to handle empty responses
    const responseText = await res.text();
    console.log('📄 Response text:', responseText);

    // Try to parse JSON, handle empty responses
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    console.log('📦 Response data:', data);

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Registration error:', error);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });

    // Provide more helpful error messages
    if (error.message.includes('Network request failed')) {
      throw new Error('Cannot connect to server. Make sure the backend is running and accessible.');
    }

    throw error;
  }
};

export const loginUser = async (username, password) => {
  try {
    console.log('🔄 Attempting to login user:', username);
    console.log('📡 Sending request to:', `${BASE_URL}/auth/login`);

    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    // Get response text first to handle empty responses
    const responseText = await res.text();
    console.log('📄 Response text:', responseText);

    // Try to parse JSON, handle empty responses
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Login error:', error);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });

    // Provide more helpful error messages
    if (error.message.includes('Network request failed')) {
      throw new Error('Cannot connect to server. Make sure the backend is running and accessible.');
    }

    throw error;
  }
};

export const getTasks = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    if (!token) {
      throw new Error('No authentication token found');
    }

    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const responseText = await res.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Get tasks error:', error);
    throw error;
  }
};

export const createTask = async (title, detail) => {
  try {
    const token = await AsyncStorage.getItem('token');

    if (!token) {
      throw new Error('No authentication token found');
    }

    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ title, detail }),
    });

    const responseText = await res.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Create task error:', error);
    throw error;
  }
};

export const updateTask = async (id, title, detail) => {
  try {
    const token = await AsyncStorage.getItem('token');

    if (!token) {
      throw new Error('No authentication token found');
    }

    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ title, detail }),
    });

    const responseText = await res.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Update task error:', error);
    throw error;
  }
};

export const deleteTask = async (id) => {
  try {
    const token = await AsyncStorage.getItem('token');

    if (!token) {
      throw new Error('No authentication token found');
    }

    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const responseText = await res.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid response (Status ${res.status}): ${responseText}`);
    }

    if (!res.ok) {
      throw new Error(data.message || `Server error (Status ${res.status})`);
    }

    return data;
  } catch (error) {
    console.error('❌ Delete task error:', error);
    throw error;
  }
};

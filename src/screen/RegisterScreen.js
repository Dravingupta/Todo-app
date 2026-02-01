import { useEffect } from 'react'
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native'
import { useState } from 'react';
import { registerUser } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';




const RegisterScreen = ({ navigation }) => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!username || !password) {
            alert('Please fill all fields');
            return;
        }

        try {
            setLoading(true);
            const data = await registerUser(username, password);

            await AsyncStorage.setItem('token', data.token);

            alert('Registered successfully');
            navigation.replace('HomeScreen');
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };




    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.card}>
                    <Text style={styles.title}>Register</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        value={username}
                        onChangeText={setUsername}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleRegister}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading ? 'Please wait...' : 'Register'}
                        </Text>
                    </TouchableOpacity>
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account?</Text>

                        <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
                            <Text style={styles.signupText}> Login</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}




export default RegisterScreen
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#dadada",
        justifyContent: "center",
        alignItems: "center",
    },

    card: {
        width: "85%",
        paddingVertical: 30,
        paddingHorizontal: 20,
        backgroundColor: "#fff",
        borderRadius: 16,
        marginBottom: 160,   // 👈 moves card upward

        elevation: 5,          // Android shadow
        shadowColor: "#000",   // iOS shadow
        shadowOpacity: 0.3,
        shadowRadius: 10,
        gap: 15,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    input: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 14,
        fontSize: 16,
        backgroundColor: "#fafafa",
    },

    button: {
        height: 50,
        backgroundColor: "#000",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 15,
    },

    footerText: {
        color: "#555",
        fontSize: 14,
    },

    signupText: {
        color: "#000",
        fontSize: 14,
        fontWeight: "600",
    },



})


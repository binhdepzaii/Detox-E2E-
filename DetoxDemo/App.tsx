import React, { useState } from 'react';
import { SafeAreaView, TextInput, Button, Text, StyleSheet, View } from 'react-native';

function App(): React.JSX.Element {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = () => {
    
    setErrorMessage('');

    
    if (!username || !password) {
      setErrorMessage('Username is required'); 
      return;
    }

    
    if (username === 'admin' && password === '123456') {
      setIsLoggedIn(true);
      setErrorMessage(''); 
    } else {
      setErrorMessage('Invalid credentials'); 
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setErrorMessage('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {isLoggedIn ? (
        <View style={styles.center} testID="home_screen">
          <Text style={styles.welcome} testID="welcome_message">
            Welcome Admin!
          </Text>
          <Button title="Logout" onPress={handleLogout} />
        </View>
      ) : (
        <View style={styles.form} testID="login_screen">
          <Text style={styles.title}>Login Demo</Text>
          
          {}
          {errorMessage ? (
            <Text style={styles.errorText} testID="error_text">
              {errorMessage}
            </Text>
          ) : null}

          {}
          <TextInput
            testID="input_username"
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              setErrorMessage(''); 
            }}
            autoCapitalize="none"
          />

          {}
          <TextInput
            testID="input_password"
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrorMessage('');
            }}
          />

          {}
          <View style={styles.buttonContainer} testID="btn_login">
            <Button title="Login" onPress={handleLogin} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  center: { alignItems: 'center' },
  form: { width: '100%' },
  title: { fontSize: 30, marginBottom: 30, textAlign: 'center', fontWeight: 'bold', color: '#333' },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 15, 
    marginBottom: 20, 
    borderRadius: 8, 
    backgroundColor: 'white',
    fontSize: 16
  },
  welcome: { fontSize: 28, color: 'green', fontWeight: 'bold', marginBottom: 20 },
  buttonContainer: { marginTop: 10 },
  
  errorText: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold'
  }
});

export default App;
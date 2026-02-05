import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 30,
  },
  signinTitle: {
    fontSize: 28,
    color: '#0a7d2c',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 30,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
  },
  signInButton: {
    backgroundColor: '#0a7d2c',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  signInText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  googleButton: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 12,
    borderRadius: 25,
  },
  googleText: {
    color: '#555',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#555',
  },
  signupText: {
    color: '#0a7d2c',
    fontWeight: 'bold',
  },
});

import { StyleSheet, View, Button, TextInput, SafeAreaView, Text } from 'react-native';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from '../../firebaseConfig';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  deleteUser,
} from 'firebase/auth';


export default function HomeScreen() {

  const [loginout, setloginout] = useState('Login');
  const [created, setCreate] = useState('create');
  const [pword, setPword] = useState('password');
  const [email, setEmail] = useState('email@mail.com');

  let n = 0;

  function debug(tag: string, str: string) {
    console.log(tag + "No. " + n.toString(), str);
    n++;
  }

  async function loginA() {
    try {
      await signInWithEmailAndPassword(auth, email, pword);
      setloginout('Logged In');
      debug("loginA", "login: " + email + " success");
    } catch (e: any) {
      debug("loginA", "login error: " + e.message);
    }
  }

  async function createA() {
    try {
      await createUserWithEmailAndPassword(auth, email, pword);
      setCreate('created');
      debug("createA", "created: " + email);
    } catch (e: any) {
      debug("createA", "create error: " + e.message);
    }
  }

  async function logoutA() {
    try {
      await signOut(auth);
      setloginout('Login');
      debug("logoutA", "logged out: " + email);
    } catch (e: any) {
      debug("logoutA", "logout error: " + e.message);
    }
  }

  async function deleteA() {
    try {
      const user = auth.currentUser;
      if (user) {
        await deleteUser(user);
        setloginout('Login');
        setCreate('create');
        debug("deleteA", "deleted: " + email);
      } else {
        debug("deleteA", "no user logged in");
      }
    } catch (e: any) {
      debug("deleteA", "delete error: " + e.message);
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.header}>
        <View style={styles.colContainer}>
          <View style={styles.rowContainer}>
            <Text>
              {loginout}
            </Text>
            <Text>
              {created}
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <TextInput style={styles.sUser}
              onChangeText={setEmail}
              value={email} />
            <TextInput style={styles.sUser}
              secureTextEntry={true}
              onChangeText={setPword}
              value={pword} />
          </View>

          <View style={styles.rowContainer}>
            <Button
              title="login"
              onPress={() => loginA()} >
            </Button>
            <Button
              title="Create"
              onPress={() => createA()} >
            </Button>
            <Button
              title="Logout"
              onPress={() => logoutA()} >
            </Button>
            <Button
              title="Delete"
              onPress={() => deleteA()} >
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 40,
    marginBottom: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  colContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 30,
  },
  sUser: {},
});

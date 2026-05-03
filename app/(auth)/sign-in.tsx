import { Link } from 'expo-router';
import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SignInProps {}

const SignIn = (props: SignInProps) => {
  return (
    <View style={styles.container}>
      <Text>SignIn</Text>
      <Link href="/(auth)/signup">Don't have an account? Sign up</Link>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {}
});

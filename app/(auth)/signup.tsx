import { Link } from 'expo-router';
import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SignUpProps {}

const SignUp = (props: SignUpProps) => {
  return (
    <View style={styles.container}>
      <Text>SignUp</Text>
      <Link href="/(auth)/sign-in">Already have an account? Sign in</Link>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {}
});

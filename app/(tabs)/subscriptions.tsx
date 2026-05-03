import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SubscriptionsProps {}

const Subscriptions = (props: SubscriptionsProps) => {
  return (
    <View style={styles.container}>
      <Text>Subscriptions</Text>
    </View>
  );
};

export default Subscriptions;

const styles = StyleSheet.create({
  container: {}
});

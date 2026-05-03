import { Link, useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SubscriptionDetailsProps {}

const SubscriptionDetails = (props: SubscriptionDetailsProps) => {
    const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.container}>
      <Text>SubscriptionDetails : {id}</Text>
      <Link href="/subscriptions">Back to Subscriptions</Link>
    </View>
  );
};

export default SubscriptionDetails;

const styles = StyleSheet.create({
  container: {}
});

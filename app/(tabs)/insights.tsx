import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface InsightsProps {}

const Insights = (props: InsightsProps) => {
  return (
    <View style={styles.container}>
      <Text>Insights</Text>
    </View>
  );
};

export default Insights;

const styles = StyleSheet.create({
  container: {}
});

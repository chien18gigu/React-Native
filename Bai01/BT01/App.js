import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Header = () => (
  <View style={styles.header}>
    <Text style={styles.headerText}>HEADER</Text>
  </View>
);

const Main = () => (
  <View style={styles.main}>
    <Text style={styles.mainText}>Main</Text>
  </View>
);

const Footer = () => (
  <View style={styles.footer}>
    <Text style={styles.footerText}>Footer</Text>
  </View>
);

class Home extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  mainText: {
    fontSize: 20,
    color: '#111827',
  },
  footer: {
    backgroundColor: '#1f2937',
    padding: 12,
    alignItems: 'center',
  },
  footerText: {
    color: '#e5e7eb',
    fontSize: 14,
  },
});

export default Home;

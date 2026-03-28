import { StyleSheet, Text, View } from 'react-native';
export default function App() {
 return (
 <View style={styles.container}>
 <Text style={styles.texto}>Hello World!</Text>
 </View>
 );
}
const styles = StyleSheet.create({
 container: {
 flex: 1,
 backgroundColor: '#1E4D8C',
 alignItems: 'center',
 justifyContent: 'center',
 },
 texto: {
 fontSize: 32,
 color: '#FFFFFF',
 fontWeight: 'bold',
 },
});
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function StopGeneratingButton() {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.icon} />
      <Text style={styles.text}>Oluşturmayı durdurun...</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE1EB', // gri-mavi border
    borderRadius: 24, // oval köşeler
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'center', // ortalamak için
  },
  icon: {
    width: 16,
    height: 16,
    backgroundColor: '#6B00A8', // mor kare
    borderRadius: 3, // kare köşeleri biraz yumuşatmak için
    marginRight: 8,
  },
  text: {
    color: '#5A5F73',
    fontSize: 16,
  },
});

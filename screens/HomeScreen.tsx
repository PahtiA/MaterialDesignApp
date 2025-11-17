import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button onPress={() => navigation.navigate('Second')}>Go to Second</Button>
    </View>
  );
}

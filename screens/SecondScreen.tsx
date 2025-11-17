import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';

export default function SecondScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Second Screen</Text>
      <Button onPress={() => navigation.goBack()}>Back</Button>
    </View>
  );
}

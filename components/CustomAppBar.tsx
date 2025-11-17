import { Appbar } from 'react-native-paper';
import { NavigationProp } from '@react-navigation/native';

type Props = {
  navigation: NavigationProp<any>;
  back?: { title: string };
  title: string;
};

export default function CustomAppBar({ navigation, back, title }: Props) {
  return (
    <Appbar.Header>
      {back ? (
        <Appbar.BackAction onPress={() => navigation.goBack()} />
      ) : (
        <Appbar.Action
          icon="arrow-right"
          onPress={() => navigation.navigate('Second')}
        />
      )}

      <Appbar.Content title={title} />
    </Appbar.Header>
  );
}

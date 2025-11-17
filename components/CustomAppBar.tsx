import { Appbar } from 'react-native-paper';
import { NavigationProp } from '@react-navigation/native';

type Props = {
  navigation: NavigationProp<any>;
  back?: { title: string };
  title: string;
};

export default function CustomAppBar({ navigation, back, title }: Props) {
  return (
    <Appbar.Header style={{ backgroundColor: '#6809ecff' }}>
      {back ? (
        <Appbar.BackAction
          onPress={() => navigation.goBack()}
          color="#ffffff"
        />
      ) : (
        <Appbar.Action
          icon="arrow-right"
          onPress={() => navigation.navigate('Second')}
          color="#ffffffff"
        />
      )}

      <Appbar.Content
        title={title}
        titleStyle={{ color: '#ffffff' }}
      />
    </Appbar.Header>
  );
}

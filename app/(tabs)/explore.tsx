import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { Pressable, View } from 'react-native';
import headerPic from '../../assets/images/header.jpg';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image 
          source={headerPic}
           style={{ width: 310, height: 310, resizeMode: 'contain' }}
           />
      }
      >
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Plants diary page
        </ThemedText>
      </ThemedView>
      <ThemedText>List your plants below: </ThemedText>
      <Collapsible title="Different Types of plants">
  <ThemedText>
    What's your favorite plant? You can choose one: {' '}
  </ThemedText>

  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 5 }}>
    {['Fern', 'Cactus', 'Strawberry', 'Orchid'].map((plant) => (
      <Pressable
        key={plant}
        onPress={() => console.log(`You selected: ${plant}`)}
        style={{
          backgroundColor: '#A0D0A0',
          paddingVertical: 8,
          paddingHorizontal: 12,
          margin: 5,
          borderRadius: 8,
        }}
      >
        <ThemedText>{plant}</ThemedText>
      </Pressable>
    ))}
  </View>
</Collapsible>

      <Collapsible title="Android, iOS, and web support">
        <ThemedText>
          You can open this project on Android, iOS, and the web. To open the web version, press{' '}
          <ThemedText type="defaultSemiBold">w</ThemedText> in the terminal running this project.
        </ThemedText>
      </Collapsible>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});

import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Platform, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PlantsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Image
        source={require('@/assets/images/plantHeader.png')}
        style={styles.headerImage}
        contentFit="cover"
      />

      <ThemedText type="title" style={{ fontSize: 40, textAlign: 'center', marginTop: Platform.OS === 'web' ? 20 : 60 }}>PLANT BIOLOGY</ThemedText>

      <ThemedText type="subtitle" style = {{ fontSize: 30 }}>What is a Plant?</ThemedText>

      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.textLeft}>Plants are living organisms that grow in soil or water and use sunlight to make their own food. They are essential for life on Earth because they produce oxygen and provide food and shelter for many living things. Plants come in many shapes and sizes and form the base of most ecosystems.</ThemedText>
        <Image
          source={require('@/assets/images/plantIntro.png')}
          style={styles.plantRight}
          contentFit="cover"
        />
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Main Parts of a Plant</ThemedText>

      <ThemedView style={styles.rowContainerLeft}>
        <Image
          source={require('@/assets/images/plantParts.png')}
          style={styles.plantLeft}
          contentFit="cover"
        />
        <ThemedText style={styles.textRight}>Plants have different parts that help them survive. Roots absorb water and nutrients, stems provide support, and leaves use sunlight to make food. These parts work together to keep the plant healthy and growing.</ThemedText>
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Roots of a Plant</ThemedText>

      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.textLeft}>Roots grow underground and hold the plant firmly in the soil. They are essential for plant life because they absorb water and minerals needed for growth and survival. Roots come in different shapes and sizes and help keep the plant healthy and stable.</ThemedText>
        <Image
          source={require('@/assets/images/plantRoot.png')}
          style={styles.plantRight}
          contentFit="cover"
        />
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Stem of a Plant</ThemedText>

      <ThemedView style={styles.rowContainerLeft}>
        <Image
          source={require('@/assets/images/plantStems.png')}
          style={styles.plantLeft}
          contentFit="cover"
        />
        <ThemedText style={styles.textRight}>The stem holds the plant upright and supports its structure. It is essential for plant life because it transports water, minerals, and food between the roots and leaves. Stems come in different shapes and sizes and help the plant grow strong and healthy.</ThemedText>
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Leaves and Photosynthesis</ThemedText>

      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.textLeft}>Leaves use sunlight, water, and carbon dioxide to make food through a process called photosynthesis. This process is essential because it also produces oxygen for other living things. Leaves come in many shapes and sizes and play a key role in keeping the plant and the environment healthy.</ThemedText>
        <Image
          source={require('@/assets/images/plantPhotosynthesis.png')}
          style={styles.plantRight}
          contentFit="cover"
        />
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Flowers and Reproduction</ThemedText>

      <ThemedView style={styles.rowContainerLeft}>
        <Image
          source={require('@/assets/images/parts_of_a_flower.png')}
          style={styles.plantLeft}
          contentFit="cover"
        />
        <ThemedText style={styles.textRight}>Flowers help plants reproduce and ensure the survival of their species. They attract pollinators like bees, butterflies, and birds, and produce seeds that grow into new plants. Flowers come in many colors and shapes, making them an important and beautiful part of the plant.</ThemedText>
      </ThemedView>

      <ThemedText type="subtitle" style={{ fontSize: 30 }}>Why Plant Biology Matters</ThemedText>

      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.textLeft}>Understanding plant biology is important for many reasons. It helps us grow food, protect ecosystems, and care for the environment. Learning about plants also teaches us how they support life on Earth and why it is important to preserve them.</ThemedText>
        <Image
          source={require('@/assets/images/plant1.png')}
          style={styles.plantRight}
          contentFit="cover"
        />
      </ThemedView>

      <Link href="/">
        <Link.Trigger>
          <ThemedText type="subtitle">Back Home</ThemedText>
        </Link.Trigger>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    gap: 8,
    padding: 16,
  },
  headerImage: {
    width: '120%',
    height: 220,
    backgroundColor: '#ddd',
    marginTop: -16,
    marginHorizontal: -16,
    marginBottom: 30,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,    marginTop: 20,  },
  textLeft: {
    flex: 1,
    lineHeight: 24,
    fontSize: 25,
  },
  plantRight: {
    width: Platform.OS === 'web' ? 250 : 150,
    height: Platform.OS === 'web' ? 300 : 200,
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  rowContainerLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 15,
    marginTop: 20,
  },
  plantLeft: {
    width: Platform.OS === 'web' ? 250 : 150,
    height: Platform.OS === 'web' ? 300 : 200,
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  textRight: {
    flex: 1,
    lineHeight: 24,
    fontSize: 25,
  },
});

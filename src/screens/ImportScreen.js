// src/screens/ImportScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function ImportScreen({ route, navigation }) {
  const { spaceImageUri } = route.params || {};
  const [selectedImage, setSelectedImage] = useState(null);

  const pickImage = async () => {
    try {
      // Demander la permission
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission requise',
          'Veuillez autoriser l\'accès à la galerie'
        );
        return;
      }

      // Ouvrir la galerie
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Erreur lors de la sélection:', error);
      Alert.alert('Erreur', 'Impossible de sélectionner l\'image');
    }
  };

  const continueToGeneration = () => {
    if (!selectedImage) {
      Alert.alert('Attention', 'Veuillez sélectionner un objet artisanal');
      return;
    }

    navigation.navigate('Generation', {
      spaceImageUri,
      objectImageUri: selectedImage,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Aperçu de l'espace capturé */}
        {spaceImageUri && (
          <View style={styles.spacePreviewContainer}>
            <Text style={styles.sectionTitle}>Votre espace :</Text>
            <Image
              source={{ uri: spaceImageUri }}
              style={styles.spaceImage}
              resizeMode="cover"
            />
          </View>
        )}

        {/* Section de sélection d'objet */}
        <View style={styles.selectionContainer}>
          <Text style={styles.sectionTitle}>Choisissez un objet artisanal :</Text>
          
          {selectedImage ? (
            <View style={styles.selectedImageContainer}>
              <Image
                source={{ uri: selectedImage }}
                style={styles.selectedImage}
                resizeMode="contain"
              />
              <TouchableOpacity
                style={styles.changeButton}
                onPress={pickImage}
              >
                <Ionicons name="refresh" size={20} color="#fff" />
                <Text style={styles.changeButtonText}>Changer</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.pickButton}
              onPress={pickImage}
            >
              <Ionicons name="images" size={50} color="#8B4513" />
              <Text style={styles.pickButtonText}>
                Sélectionner depuis la galerie
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Ionicons name="information-circle" size={24} color="#8B4513" />
          <Text style={styles.instructionsText}>
            Choisissez une photo d'un objet artisanal marocain (poterie, tapis, lampe, etc.)
          </Text>
        </View>

        {/* Bouton continuer */}
        {selectedImage && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={continueToGeneration}
          >
            <Text style={styles.continueButtonText}>Continuer</Text>
            <Ionicons name="arrow-forward" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  scrollContent: {
    padding: 20,
  },
  spacePreviewContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
  },
  spaceImage: {
    width: '100%',
    height: 150,
    borderRadius: 15,
  },
  selectionContainer: {
    marginBottom: 20,
  },
  pickButton: {
    backgroundColor: '#fff',
    padding: 40,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#8B4513',
    borderStyle: 'dashed',
  },
  pickButtonText: {
    marginTop: 15,
    fontSize: 16,
    color: '#8B4513',
    fontWeight: '600',
  },
  selectedImageContainer: {
    position: 'relative',
  },
  selectedImage: {
    width: '100%',
    height: 250,
    borderRadius: 15,
    backgroundColor: '#fff',
  },
  changeButton: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    flexDirection: 'row',
    backgroundColor: '#8B4513',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  changeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  instructionsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  instructionsText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  continueButton: {
    flexDirection: 'row',
    backgroundColor: '#8B4513',
    padding: 18,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
});

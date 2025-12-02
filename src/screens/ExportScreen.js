// src/screens/ExportScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { Ionicons } from '@expo/vector-icons';

export default function ExportScreen({ route, navigation }) {
  const {
    spaceImageUri,
    model3DUri,
    objectPosition,
    objectScale,
    objectRotation,
  } = route.params || {};

  const [isExporting, setIsExporting] = useState(false);
  const [exportedImageUri, setExportedImageUri] = useState(null);
  const viewRef = useRef(null);

  const captureImage = async () => {
    try {
      setIsExporting(true);

      // Capturer la vue avec les bonnes options
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });

      setExportedImageUri(uri);
      setIsExporting(false);

      Alert.alert(
        'Succès !',
        'Votre création a été générée avec succès',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Erreur de capture:', error);
      setIsExporting(false);
      Alert.alert('Erreur', 'Impossible de générer l\'image');
    }
  };

  const saveToGallery = async () => {
    if (!exportedImageUri) {
      Alert.alert('Attention', 'Veuillez d\'abord générer l\'image');
      return;
    }

    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission requise',
          'Veuillez autoriser l\'accès à la galerie'
        );
        return;
      }

      await MediaLibrary.saveToLibraryAsync(exportedImageUri);
      
      Alert.alert(
        'Sauvegardé !',
        'L\'image a été enregistrée dans votre galerie',
        [
          {
            text: 'Nouvelle création',
            onPress: () => navigation.navigate('Home'),
          },
          { text: 'OK' },
        ]
      );
    } catch (error) {
      console.error('Erreur de sauvegarde:', error);
      Alert.alert('Erreur', 'Impossible de sauvegarder l\'image');
    }
  };

  const shareImage = async () => {
    if (!exportedImageUri) {
      Alert.alert('Attention', 'Veuillez d\'abord générer l\'image');
      return;
    }

    try {
      const isAvailable = await Sharing.isAvailableAsync();
      
      if (!isAvailable) {
        Alert.alert('Erreur', 'Le partage n\'est pas disponible sur cet appareil');
        return;
      }

      await Sharing.shareAsync(exportedImageUri, {
        mimeType: 'image/png',
        dialogTitle: 'Partager votre création',
      });
    } catch (error) {
      console.error('Erreur de partage:', error);
      Alert.alert('Erreur', 'Impossible de partager l\'image');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Vue à capturer - IMPORTANT: collapsable={false} */}
        <View ref={viewRef} style={styles.previewContainer} collapsable={false}>
          {spaceImageUri ? (
            <>
              <Image source={{ uri: spaceImageUri }} style={styles.backgroundImage} />
              
              {/* Objet placé */}
              {model3DUri && (
                <View
                  style={[
                    styles.placedObject,
                    {
                      left: objectPosition?.x - 50 || 150,
                      top: objectPosition?.y - 50 || 200,
                      transform: [
                        { scale: objectScale || 1 },
                        { rotate: `${objectRotation || 0}deg` },
                      ],
                    },
                  ]}
                >
                  <Image
                    source={{ uri: model3DUri }}
                    style={styles.objectImage}
                    resizeMode="contain"
                  />
                </View>
              )}
            </>
          ) : (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>Aucune image disponible</Text>
            </View>
          )}
        </View>

        {/* Aperçu de l'image exportée */}
        {exportedImageUri && (
          <View style={styles.exportedPreview}>
            <Text style={styles.previewTitle}>Aperçu de l'export :</Text>
            <Image
              source={{ uri: exportedImageUri }}
              style={styles.exportedImage}
              resizeMode="contain"
            />
          </View>
        )}

        {/* Boutons d'action */}
        <View style={styles.actionsContainer}>
          {!exportedImageUri ? (
            <TouchableOpacity
              style={[styles.button, styles.generateButton]}
              onPress={captureImage}
              disabled={isExporting}
            >
              {isExporting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name="image" size={24} color="#fff" />
                  <Text style={styles.buttonText}>Générer l'image</Text>
                </>
              )}
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={saveToGallery}
              >
                <Ionicons name="save" size={24} color="#fff" />
                <Text style={styles.buttonText}>Enregistrer</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.shareButton]}
                onPress={shareImage}
              >
                <Ionicons name="share-social" size={24} color="#fff" />
                <Text style={styles.buttonText}>Partager</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.newButton]}
                onPress={() => navigation.navigate('Home')}
              >
                <Ionicons name="add-circle" size={24} color="#fff" />
                <Text style={styles.buttonText}>Nouvelle création</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Informations */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={24} color="#8B4513" />
          <Text style={styles.infoText}>
            {!exportedImageUri
              ? 'Appuyez sur "Générer l\'image" pour créer votre rendu final'
              : 'Votre création est prête ! Enregistrez-la ou partagez-la'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  previewContainer: {
    width: '100%',
    height: 300,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#000',
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placedObject: {
    position: 'absolute',
    width: 100,
    height: 100,
  },
  objectImage: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#fff',
    fontSize: 16,
  },
  exportedPreview: {
    marginTop: 20,
    alignItems: 'center',
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
  },
  exportedImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
  },
  actionsContainer: {
    marginTop: 20,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  generateButton: {
    backgroundColor: '#8B4513',
  },
  saveButton: {
    backgroundColor: '#228B22',
  },
  shareButton: {
    backgroundColor: '#4169E1',
  },
  newButton: {
    backgroundColor: '#CD853F',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
});

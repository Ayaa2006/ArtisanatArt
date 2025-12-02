// src/screens/GenerationScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GenerationScreen({ route, navigation }) {
  const { spaceImageUri, objectImageUri } = route.params || {};
  const [isGenerating, setIsGenerating] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    simulateGeneration();
  }, []);

  const simulateGeneration = () => {
    // Simulation de la génération 3D avec progression
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          // Navigation vers le placement avec l'image de l'objet comme modèle 3D simulé
          navigation.navigate('Placement', {
            spaceImageUri,
            model3DUri: objectImageUri, // Pour l'instant on utilise l'image 2D
          });
        }, 500);
      }
    }, 300);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* En-tête */}
        <View style={styles.header}>
          <Ionicons name="cube" size={60} color="#8B4513" />
          <Text style={styles.title}>Génération du modèle 3D</Text>
          <Text style={styles.subtitle}>
            L'IA crée votre modèle 3D...
          </Text>
        </View>

        {/* Aperçu des images */}
        <View style={styles.imagesContainer}>
          <View style={styles.imageBox}>
            <Text style={styles.imageLabel}>Votre espace</Text>
            {spaceImageUri && (
              <Image
                source={{ uri: spaceImageUri }}
                style={styles.previewImage}
                resizeMode="cover"
              />
            )}
          </View>

          <Ionicons name="arrow-forward" size={30} color="#8B4513" style={styles.arrow} />

          <View style={styles.imageBox}>
            <Text style={styles.imageLabel}>Objet artisanal</Text>
            {objectImageUri && (
              <Image
                source={{ uri: objectImageUri }}
                style={styles.previewImage}
                resizeMode="contain"
              />
            )}
          </View>
        </View>

        {/* Indicateur de progression */}
        <View style={styles.progressContainer}>
          <ActivityIndicator size="large" color="#8B4513" />
          <Text style={styles.progressText}>{progress}%</Text>
          
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>

          <Text style={styles.statusText}>
            {progress < 30 && "Analyse de l'objet..."}
            {progress >= 30 && progress < 60 && "Création du maillage 3D..."}
            {progress >= 60 && progress < 90 && "Application des textures..."}
            {progress >= 90 && "Finalisation du modèle..."}
          </Text>
        </View>

        {/* Informations */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={24} color="#8B4513" />
          <Text style={styles.infoText}>
            La génération d'un modèle 3D peut prendre quelques secondes.
            Veuillez patienter...
          </Text>
        </View>

        {/* Note technique */}
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>Note technique :</Text>
          <Text style={styles.noteText}>
            Cette démo utilise une simulation. Pour une vraie génération 3D,
            intégrez une API comme Fal.ai, Meshy, ou Hunyuan3D.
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  imageBox: {
    flex: 1,
    alignItems: 'center',
  },
  imageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4513',
    marginBottom: 8,
  },
  previewImage: {
    width: '100%',
    height: 100,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  arrow: {
    marginHorizontal: 10,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  progressText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8B4513',
    marginVertical: 15,
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 15,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B4513',
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  noteBox: {
    backgroundColor: '#FFF8E1',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA000',
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 5,
  },
  noteText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
});

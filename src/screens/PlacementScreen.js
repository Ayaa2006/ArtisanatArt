// src/screens/PlacementScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  PanResponder,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PlacementScreen({ route, navigation }) {
  const { spaceImageUri, model3DUri } = route.params || {};
  const [objectPosition, setObjectPosition] = useState({ x: 150, y: 200 });
  const [objectScale, setObjectScale] = useState(1);
  const [objectRotation, setObjectRotation] = useState(0);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) => {
      setObjectPosition({
        x: gestureState.moveX,
        y: gestureState.moveY - 100,
      });
    },
  });

  const handleScale = (increment) => {
    setObjectScale(prev => Math.max(0.5, Math.min(2, prev + increment)));
  };

  const handleRotate = (degrees) => {
    setObjectRotation(prev => (prev + degrees) % 360);
  };

  const handleExport = () => {
    navigation.navigate('Export', {
      spaceImageUri,
      model3DUri,
      objectPosition,
      objectScale,
      objectRotation,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Vue AR simulée */}
        <View style={styles.arContainer}>
          {spaceImageUri && (
            <Image
              source={{ uri: spaceImageUri }}
              style={styles.backgroundImage}
              resizeMode="cover"
            />
          )}
          
          {/* Objet 3D déplaçable */}
          <View
            {...panResponder.panHandlers}
            style={[
              styles.object3D,
              {
                left: objectPosition.x - 50,
                top: objectPosition.y - 50,
                transform: [
                  { scale: objectScale },
                  { rotate: `${objectRotation}deg` },
                ],
              },
            ]}
          >
            {model3DUri && (
              <Image
                source={{ uri: model3DUri }}
                style={styles.objectImage}
                resizeMode="contain"
              />
            )}
          </View>
        </View>

        {/* Contrôles */}
        <View style={styles.controlsContainer}>
          <Text style={styles.controlsTitle}>Ajustez l'objet :</Text>
          
          {/* Contrôles d'échelle */}
          <View style={styles.controlRow}>
            <Text style={styles.controlLabel}>Taille</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => handleScale(-0.1)}
              >
                <Ionicons name="remove" size={20} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.scaleText}>{(objectScale * 100).toFixed(0)}%</Text>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => handleScale(0.1)}
              >
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Contrôles de rotation */}
          <View style={styles.controlRow}>
            <Text style={styles.controlLabel}>Rotation</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => handleRotate(-15)}
              >
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.scaleText}>{objectRotation}°</Text>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => handleRotate(15)}
              >
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Bouton d'export */}
          <TouchableOpacity
            style={styles.exportButton}
            onPress={handleExport}
          >
            <Ionicons name="checkmark-circle" size={24} color="#fff" />
            <Text style={styles.exportButtonText}>Valider et Exporter</Text>
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <View style={styles.infoBox}>
          <Ionicons name="hand-left" size={20} color="#8B4513" />
          <Text style={styles.infoText}>
            Déplacez l'objet avec votre doigt pour le positionner
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
  },
  arContainer: {
    flex: 1,
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  object3D: {
    position: 'absolute',
    width: 100,
    height: 100,
  },
  objectImage: {
    width: '100%',
    height: '100%',
  },
  controlsContainer: {
    backgroundColor: '#FFF8DC',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  controlsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 15,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  controlLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  buttonGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    backgroundColor: '#8B4513',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleText: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 50,
    textAlign: 'center',
  },
  exportButton: {
    flexDirection: 'row',
    backgroundColor: '#228B22',
    padding: 18,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 248, 220, 0.95)',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
});

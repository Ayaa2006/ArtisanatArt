// src/services/api3D.js
import * as FileSystem from 'expo-file-system';

// Configuration de l'API (choisir un provider)
const API_CONFIG = {
  // Option 1: Meshy.ai
  meshy: {
    apiKey: 'msy_1a2b3c4d5e6f7g8h9i0j',
    baseUrl: 'https://api.meshy.ai/v1',
    endpoint: '/image-to-3d',
  },
  
  // Option 2: TripoAI
  tripo: {
    apiKey: 'msy_1a2b3c4d5e6f7g8h9i0j',
    baseUrl: 'https://api.tripo3d.ai/v1',
    endpoint: '/generate',
  },
  
  // Option 3: LumaAI
  luma: {
    apiKey: 'msy_1a2b3c4d5e6f7g8h9i0j',
    baseUrl: 'https://api.lumalabs.ai/v1',
    endpoint: '/imagine-3d',
  },
};

// Provider actif (changer selon vos besoins)
const ACTIVE_PROVIDER = 'meshy';

/**
 * Génère un modèle 3D à partir d'une image
 * @param {string} imageUri - URI de l'image locale
 * @returns {Promise<Object>} - Données du modèle 3D
 */
export async function generate3DModel(imageUri) {
  try {
    const config = API_CONFIG[ACTIVE_PROVIDER];
    
    // Lire l'image en base64
    const base64Image = await FileSystem.readAsStringAsync(imageUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // Préparer la requête selon le provider
    let requestBody;
    let headers;

    switch (ACTIVE_PROVIDER) {
      case 'meshy':
        requestBody = await generateWithMeshy(base64Image, config);
        headers = {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
        };
        break;

      case 'tripo':
        requestBody = await generateWithTripo(base64Image, config);
        headers = {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
        };
        break;

      case 'luma':
        requestBody = await generateWithLuma(base64Image, config);
        headers = {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
        };
        break;

      default:
        throw new Error('Provider non configuré');
    }

    // Envoyer la requête
    const response = await fetch(`${config.baseUrl}${config.endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erreur API');
    }

    const data = await response.json();

    // Télécharger le modèle 3D
    const modelUri = await downloadModel(data);

    return {
      success: true,
      modelUri,
      data,
    };

  } catch (error) {
    console.error('Erreur génération 3D:', error);
    
    // En mode développement, retourner l'image source comme fallback
    if (__DEV__) {
      console.warn('Mode développement: utilisation de l\'image source');
      return {
        success: false,
        modelUri: imageUri, // Utilise l'image originale
        error: error.message,
      };
    }
    
    throw error;
  }
}

/**
 * Génération avec Meshy.ai
 */
async function generateWithMeshy(base64Image, config) {
  return {
    image_url: `data:image/jpeg;base64,${base64Image}`,
    enable_pbr: true,
    resolution: 'medium',
    topology: 'quad',
  };
}

/**
 * Génération avec TripoAI
 */
async function generateWithTripo(base64Image, config) {
  return {
    type: 'image_to_model',
    file: `data:image/jpeg;base64,${base64Image}`,
    model_version: 'default',
  };
}

/**
 * Génération avec LumaAI
 */
async function generateWithLuma(base64Image, config) {
  return {
    image: `data:image/jpeg;base64,${base64Image}`,
    quality: 'high',
    format: 'glb',
  };
}

/**
 * Télécharge le modèle 3D généré
 * @param {Object} apiResponse - Réponse de l'API
 * @returns {Promise<string>} - URI locale du modèle
 */
async function downloadModel(apiResponse) {
  try {
    // Extraire l'URL du modèle selon le provider
    let modelUrl;
    
    switch (ACTIVE_PROVIDER) {
      case 'meshy':
        modelUrl = apiResponse.model_urls?.glb || apiResponse.result?.model_url;
        break;
      case 'tripo':
        modelUrl = apiResponse.model?.url || apiResponse.result;
        break;
      case 'luma':
        modelUrl = apiResponse.model_url || apiResponse.file_url;
        break;
    }

    if (!modelUrl) {
      throw new Error('URL du modèle introuvable');
    }

    // Télécharger le fichier
    const fileName = `model_${Date.now()}.glb`;
    const localUri = `${FileSystem.documentDirectory}${fileName}`;

    const downloadResult = await FileSystem.downloadAsync(modelUrl, localUri);

    if (downloadResult.status !== 200) {
      throw new Error('Échec du téléchargement du modèle');
    }

    return downloadResult.uri;

  } catch (error) {
    console.error('Erreur téléchargement modèle:', error);
    throw error;
  }
}

/**
 * Vérifie le statut de génération (pour les APIs asynchrones)
 * @param {string} taskId - ID de la tâche
 * @returns {Promise<Object>} - Statut de la génération
 */
export async function checkGenerationStatus(taskId) {
  try {
    const config = API_CONFIG[ACTIVE_PROVIDER];
    
    const response = await fetch(`${config.baseUrl}/tasks/${taskId}`, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Impossible de vérifier le statut');
    }

    return await response.json();

  } catch (error) {
    console.error('Erreur vérification statut:', error);
    throw error;
  }
}

/**
 * Liste les modèles 3D générés (stockés localement)
 * @returns {Promise<Array>} - Liste des modèles
 */
export async function listLocalModels() {
  try {
    const files = await FileSystem.readDirectoryAsync(
      FileSystem.documentDirectory
    );

    const models = files
      .filter(file => file.endsWith('.glb') || file.endsWith('.gltf'))
      .map(file => ({
        name: file,
        uri: `${FileSystem.documentDirectory}${file}`,
      }));

    return models;

  } catch (error) {
    console.error('Erreur liste modèles:', error);
    return [];
  }
}

/**
 * Supprime un modèle 3D local
 * @param {string} modelUri - URI du modèle à supprimer
 */
export async function deleteLocalModel(modelUri) {
  try {
    await FileSystem.deleteAsync(modelUri, { idempotent: true });
    return true;
  } catch (error) {
    console.error('Erreur suppression modèle:', error);
    return false;
  }
}

// Export de la configuration pour permettre la modification
export { ACTIVE_PROVIDER, API_CONFIG };

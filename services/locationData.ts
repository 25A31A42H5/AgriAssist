
export interface DistrictProfile {
  name: string;
  state: string;
  lat: number;
  lng: number;
  majorCrops: string[];
  soilType: string;
  climate: string;
}

export const INDIAN_DISTRICTS: DistrictProfile[] = [
  // Andhra Pradesh
  { name: 'Surampalem (Peddapuram)', state: 'Andhra Pradesh', lat: 17.0924, lng: 82.0477, majorCrops: ['Paddy', 'Sugarcane', 'Tobacco', 'Oilseeds'], soilType: 'Alluvial/Deltaic', climate: 'Humid Tropical' },
  { name: 'Kakinada', state: 'Andhra Pradesh', lat: 16.9891, lng: 82.2475, majorCrops: ['Paddy', 'Coconut', 'Sugarcane'], soilType: 'Alluvial/Deltaic', climate: 'Humid Tropical' },
  { name: 'East Godavari', state: 'Andhra Pradesh', lat: 17.3213, lng: 82.0413, majorCrops: ['Rice', 'Maize', 'Oilseeds'], soilType: 'Red/Black', climate: 'Hot & Humid' },
  { name: 'Guntur', state: 'Andhra Pradesh', lat: 16.3067, lng: 80.4365, majorCrops: ['Chilli', 'Cotton', 'Tobacco'], soilType: 'Black Cotton', climate: 'Semi-Arid' },
  { name: 'Kurnool', state: 'Andhra Pradesh', lat: 15.8281, lng: 78.0373, majorCrops: ['Groundnut', 'Sunflower', 'Paddy'], soilType: 'Red/Black', climate: 'Arid' },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lng: 83.2185, majorCrops: ['Sugarcane', 'Cashew', 'Mango'], soilType: 'Laterite', climate: 'Coastal Tropical' },
  
  // Telangana
  { name: 'Warangal', state: 'Telangana', lat: 17.9689, lng: 79.5941, majorCrops: ['Cotton', 'Paddy', 'Chilli'], soilType: 'Red Sandy', climate: 'Semi-Arid' },
  { name: 'Nizamabad', state: 'Telangana', lat: 18.6725, lng: 78.0941, majorCrops: ['Turmeric', 'Maize', 'Soybean'], soilType: 'Black/Red', climate: 'Tropical' },
  
  // Maharashtra
  { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882, majorCrops: ['Oranges', 'Cotton', 'Soybean'], soilType: 'Black Cotton', climate: 'Tropical Dry' },
  { name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lng: 73.7898, majorCrops: ['Grapes', 'Onions', 'Tomato'], soilType: 'Black Clayey', climate: 'Mediterranean-like' },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, majorCrops: ['Sugarcane', 'Jowar', 'Bajra'], soilType: 'Deccan Trap Black', climate: 'Tropical Wet & Dry' },
  
  // Punjab
  { name: 'Ludhiana', state: 'Punjab', lat: 30.9010, lng: 75.8573, majorCrops: ['Wheat', 'Paddy', 'Potato'], soilType: 'Alluvial/Loamy', climate: 'Sub-Tropical' },
  { name: 'Amritsar', state: 'Punjab', lat: 31.6340, lng: 74.8723, majorCrops: ['Basmati Rice', 'Wheat', 'Mustard'], soilType: 'Fine Alluvial', climate: 'Semi-Arid' },
  
  // Uttar Pradesh
  { name: 'Lakhimpur Kheri', state: 'Uttar Pradesh', lat: 27.9472, lng: 80.7781, majorCrops: ['Sugarcane', 'Wheat', 'Mentha'], soilType: 'Terai Alluvial', climate: 'Humid Subtropical' },
  { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lng: 83.0063, majorCrops: ['Rice', 'Vegetables', 'Mango'], soilType: 'Gangetic Alluvial', climate: 'Subtropical' },
  
  // Karnataka
  { name: 'Hassan', state: 'Karnataka', lat: 13.0621, lng: 76.2711, majorCrops: ['Coffee', 'Potato', 'Cardamom'], soilType: 'Red Loamy', climate: 'Hilly/Cool' },
  { name: 'Belagavi', state: 'Karnataka', lat: 15.8497, lng: 74.4977, majorCrops: ['Sugarcane', 'Soybean', 'Tobacco'], soilType: 'Deep Black', climate: 'Humid' },
  
  // Tamil Nadu
  { name: 'Thanjavur', state: 'Tamil Nadu', lat: 10.7870, lng: 79.1378, majorCrops: ['Rice', 'Coconut', 'Black Gram'], soilType: 'Cauvery Alluvial', climate: 'Tropical' },
];
